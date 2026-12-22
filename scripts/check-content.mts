// Checks named wonders and new topics without the generated indexes:
//   npx tsx scripts/check-content.mts <slug> ...
import { existsSync } from "node:fs";
import { DEPTH_LEVELS, LOCALES, wonderIssues, type Topic, type Wonder } from "../packages/shared/src/index.ts";

const camel = (slug: string) => slug.replace(/-(.)/g, (_, c: string) => c.toUpperCase());
async function load<T>(path: string, slug: string): Promise<T | null> {
  const url = new URL(`../packages/shared/src/${path}/${slug}.ts`, import.meta.url);
  if (!existsSync(url)) return null;
  const found = ((await import(url.href)) as Record<string, T>)[camel(slug)];
  if (!found) throw new Error(`${path}/${slug}.ts must export ${camel(slug)}`);
  return found;
}

for (const slug of process.argv.slice(2)) {
  const issues: string[] = [];
  try {
    const wonder = await load<Wonder>("wonders", slug);
    if (!wonder) issues.push("no wonder file");
    else {
      if (wonder.slug !== slug) issues.push(`wonder slug is ${wonder.slug}`);
      issues.push(...wonderIssues(wonder));
    }
    const topic = await load<Topic>("topics/more", slug);
    if (topic) {
      if (topic.slug !== slug) issues.push(`topic slug is ${topic.slug}`);
      for (const locale of LOCALES) {
        const words = DEPTH_LEVELS.map((level) => topic.content[locale][level].body.split(/\s+/).length);
        if (words.some((count, i) => i > 0 && count <= (words[i - 1] ?? 0)))
          issues.push(`${locale} bodies must grow with depth, got ${words.join(", ")} words`);
      }
    } else if (!existsSync(new URL(`../packages/shared/src/topics/${slug}.ts`, import.meta.url))) issues.push("no article file");
  } catch (error) {
    issues.push(error instanceof Error ? error.message : String(error));
  }
  console.log(issues.length ? `✗ ${slug}\n${issues.map((issue) => `    ${issue}`).join("\n")}` : `✓ ${slug}`);
  if (issues.length) process.exitCode = 1;
}
