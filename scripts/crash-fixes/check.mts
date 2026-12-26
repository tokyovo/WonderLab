// The one thing Claude may start: tests or types of one package, with no
// network, no secret, no other process in sight and nothing it can write to.
//
// It is a tool of its own (MCP over stdin and stdout) because Claude must have
// no shell: Claude Code runs commands that only read without asking, in every
// permission mode, and one of those could read the token of its own process.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { SOURCE_FOLDERS } from "./patch.mts";
import { isStarted, ROOT } from "./repo.mts";

const OUTPUT_KEPT = 20_000;
const PACKAGES = SOURCE_FOLDERS.map((folder) => dirname(folder));

export interface Check {
  cwd: string;
  command: string[];
}

/** Null for anything but the types of a package, all its tests, or some of its test files. */
export function parseCheck(input: unknown): Check | null {
  const { kind, paths } = Object(input) as { kind?: unknown; paths?: unknown };
  if (!Array.isArray(paths) || !paths.every((path) => typeof path === "string")) return null;
  const owner = PACKAGES.find((each) => paths[0] === each || paths[0]?.startsWith(`${each}/`));
  if (!owner) return null;
  const bin = (name: string) => join(ROOT, owner, "node_modules/.bin", name);
  if (kind === "types") return paths.length === 1 && paths[0] === owner ? { cwd: owner, command: [bin("tsc"), "--noEmit"] } : null;
  if (kind !== "test") return null;
  if (paths.length === 1 && paths[0] === owner) return { cwd: owner, command: [bin("vitest"), "run"] };
  const files = paths.filter(
    (path) =>
      /^[\w()[\]./-]+\.test\.tsx?$/.test(path) &&
      path.startsWith(`${owner}/src/`) &&
      !path.includes("..") &&
      existsSync(join(ROOT, path)),
  );
  if (files.length !== paths.length) return null;
  return { cwd: owner, command: [bin("vitest"), "run", ...files.map((file) => file.slice(owner.length + 1))] };
}

export function sandboxed({ cwd, command }: Check): string[] {
  const here = join(ROOT, cwd);
  return [
    "bwrap", "--unshare-all", "--die-with-parent", "--new-session",
    "--ro-bind", "/", "/", "--dev", "/dev", "--proc", "/proc",
    // /run holds Docker's socket, which leads out of here. /home holds what
    // the runner and Claude keep; only the checkout and Node come back.
    "--tmpfs", "/run", "--tmpfs", "/tmp", "--tmpfs", "/home",
    "--ro-bind", ROOT, ROOT,
    // Where vite keeps its own files. Gone when the command ends.
    ...[".vite", ".vite-temp"].flatMap((name) => ["--tmpfs", join(here, "node_modules", name)]),
    "--clearenv", "--setenv", "PATH", `${dirname(process.execPath)}:/usr/bin:/bin`,
    "--setenv", "HOME", "/tmp", "--setenv", "CI", "1", "--setenv", "NO_COLOR", "1",
    "--chdir", here, "--", ...command,
  ];
}

function run(check: Check): { passed: boolean; output: string } {
  for (const name of [".vite", ".vite-temp"]) mkdirSync(join(ROOT, check.cwd, "node_modules", name), { recursive: true });
  const [bwrap, ...args] = sandboxed(check);
  const { status, stdout, stderr, error } = spawnSync(bwrap!, args, { encoding: "utf8", timeout: 8 * 60_000, maxBuffer: 32 * 1024 * 1024 });
  const output = [stdout, stderr, error?.message].filter(Boolean).join("\n");
  return { passed: status === 0, output: output.slice(-OUTPUT_KEPT) };
}

const TOOL = {
  name: "check",
  description: "Runs the types or the tests of one package, without network and without writing anything.",
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["kind", "paths"],
    properties: {
      kind: { enum: ["test", "types"] },
      paths: {
        type: "array",
        items: { type: "string" },
        description: `One of ${PACKAGES.join(", ")}; or, for "test", existing test files of one of them, from the root of the repository`,
      },
    },
  },
};

/** The answer to one message of the protocol, or null for a notice. */
export function answer(message: { id?: unknown; method?: unknown; params?: unknown }, start = run): object | null {
  if (message.id === undefined) return null;
  const result = (value: object) => ({ jsonrpc: "2.0", id: message.id, result: value });
  const params = Object(message.params) as { protocolVersion?: unknown; name?: unknown; arguments?: unknown };
  switch (message.method) {
    case "initialize":
      return result({
        protocolVersion: params.protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: "checks", version: "1.0.0" },
      });
    case "ping":
      return result({});
    case "tools/list":
      return result({ tools: [TOOL] });
    case "tools/call": {
      const check = params.name === TOOL.name ? parseCheck(params.arguments) : null;
      const { passed, output } = check ? start(check) : { passed: false, output: `Not possible. ${TOOL.inputSchema.properties.paths.description}` };
      return result({ isError: !passed, content: [{ type: "text", text: `${passed ? "Passed" : "Failed"}\n${output}` }] });
    }
    default:
      return { jsonrpc: "2.0", id: message.id, error: { code: -32601, message: "Unknown method" } };
  }
}

// Tries what must be impossible inside. Claude does not start unless all of it fails.
const PROBE = `
const fs = require("node:fs"), net = require("node:net");
const open = [];
for (const file of [${JSON.stringify(join(ROOT, "probe"))}, "/etc/probe", "/usr/probe"])
  try { fs.writeFileSync(file, ""); open.push("writes " + file); } catch {}
if (fs.existsSync("/run/docker.sock")) open.push("sees Docker");
if (process.env.PROBE_SECRET) open.push("sees the environment");
if (fs.readdirSync("/proc").filter((name) => /^\\d+$/.test(name)).length > 4) open.push("sees other processes");
const socket = net.connect({ host: "1.1.1.1", port: 443, timeout: 5000 });
const end = (reached) => { if (reached) open.push("reaches the network"); console.log(open.join("\\n") || "closed"); process.exit(open.length); };
socket.on("connect", () => end(true)).on("error", () => end(false)).on("timeout", () => end(false));
`;

if (isStarted(import.meta.url)) {
  if (process.argv[2] === "prove") {
    process.env.PROBE_SECRET = "1";
    const results = [
      run({ cwd: "apps/mobile", command: [process.execPath, "-e", PROBE] }),
      // And the tests must still work in there.
      ...PACKAGES.map((owner) => run(parseCheck({ kind: "types", paths: [owner] })!)),
      run(parseCheck({ kind: "test", paths: ["apps/mobile/src/family.test.ts"] })!),
    ];
    for (const { passed, output } of results) console.log(passed ? "ok" : "FAILED", output);
    process.exit(results.every((each) => each.passed) ? 0 : 1);
  }
  for await (const line of createInterface({ input: process.stdin })) {
    const reply = answer(JSON.parse(line));
    if (reply) process.stdout.write(`${JSON.stringify(reply)}\n`);
  }
}
