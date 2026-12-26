/** The few GitHub calls the workflow needs. A failed call is never repeated:
 *  the next run reads what is there and goes on from it. */
export interface Issue {
  number: number;
  open: boolean;
  /** Made by our own workflow. Anybody can open an issue in a public repository. */
  ours: boolean;
  body: string;
  labels: string[];
  createdAt: string;
}

export interface Comment {
  ours: boolean;
  body: string;
  createdAt: string;
}

export interface GitHub {
  issues(): Promise<Issue[]>;
  commentsSince(when: Date): Promise<Comment[]>;
  createIssue(title: string, body: string, label: string): Promise<number>;
  addLabel(issue: number, label: string): Promise<void>;
  comment(issue: number, body: string): Promise<void>;
  createDraft(branch: string, title: string, body: string): Promise<string>;
}

const ACTIONS_BOT = 41898282;

interface RawIssue {
  number: number;
  state: string;
  body: string | null;
  labels: { name: string }[];
  created_at: string;
  user: { id: number } | null;
  pull_request?: unknown;
}
type RawComment = Pick<RawIssue, "body" | "created_at" | "user">;

export function gitHub(repository: string, token: string): GitHub {
  async function call<T>(method: string, path: string, body?: object): Promise<T> {
    const response = await fetch(`https://api.github.com/repos/${repository}${path}`, {
      method,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
      ...(body && { body: JSON.stringify(body) }),
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status} to ${method} ${path.split("?")[0]}`);
    return (await response.json()) as T;
  }

  async function all<T>(path: string): Promise<T[]> {
    const found: T[] = [];
    for (let page = 1; ; page++) {
      const some = await call<T[]>("GET", `${path}&per_page=100&page=${page}`);
      found.push(...some);
      if (some.length < 100) return found;
    }
  }

  const ours = (raw: { user: { id: number } | null }) => raw.user?.id === ACTIONS_BOT;

  return {
    async issues() {
      const raw = await all<RawIssue>("/issues?state=all&creator=github-actions%5Bbot%5D");
      return raw
        .filter((issue) => !issue.pull_request)
        .map((issue) => ({
          number: issue.number,
          open: issue.state === "open",
          ours: ours(issue),
          body: issue.body ?? "",
          labels: issue.labels.map((label) => label.name),
          createdAt: issue.created_at,
        }));
    },
    async commentsSince(when) {
      const raw = await all<RawComment>(`/issues/comments?since=${when.toISOString()}`);
      return raw.map((each) => ({ ours: ours(each), body: each.body ?? "", createdAt: each.created_at }));
    },
    async createIssue(title, body, label) {
      return (await call<{ number: number }>("POST", "/issues", { title, body, labels: [label] })).number;
    },
    async addLabel(issue, label) {
      const now = await call<{ name: string }[]>("POST", `/issues/${issue}/labels`, { labels: [label] });
      if (!now.some((each) => each.name === label)) throw new Error(`GitHub did not keep the label ${label}`);
    },
    async comment(issue, body) {
      await call("POST", `/issues/${issue}/comments`, { body });
    },
    async createDraft(branch, title, body) {
      const made = await call<{ html_url: string }>("POST", "/pulls", {
        title,
        body,
        head: branch,
        base: "main",
        draft: true,
        maintainer_can_modify: false,
      });
      return made.html_url;
    },
  };
}

export function gitHubFromEnv(): GitHub {
  const { GITHUB_REPOSITORY, GITHUB_TOKEN } = process.env;
  if (!GITHUB_REPOSITORY || !GITHUB_TOKEN) throw new Error("GITHUB_REPOSITORY and GITHUB_TOKEN are needed");
  return gitHub(GITHUB_REPOSITORY, GITHUB_TOKEN);
}
