import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DEPTH_LEVELS, LOCALES, TOPICS } from "@wonderlab/shared";

function sqlString(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

const statements: string[] = [
  "DELETE FROM topic_levels;",
  "DELETE FROM topics;",
];

TOPICS.forEach((topic, index) => {
  statements.push(
    `INSERT INTO topics (slug, category, illustration_svg, sort_order) VALUES (${sqlString(topic.slug)}, ${sqlString(topic.category)}, ${sqlString(topic.illustrationSvg)}, ${index});`,
  );
  for (const locale of LOCALES) {
    for (const level of DEPTH_LEVELS) {
      const variant = topic.content[locale][level];
      statements.push(
        `INSERT INTO topic_levels (slug, locale, level, title, dek, body, key_takeaways, did_you_know, quiz_json) VALUES (${sqlString(topic.slug)}, ${sqlString(locale)}, ${sqlString(level)}, ${sqlString(variant.title)}, ${sqlString(variant.dek)}, ${sqlString(variant.body)}, ${sqlString(JSON.stringify(variant.keyTakeaways))}, ${sqlString(variant.didYouKnow)}, ${sqlString(JSON.stringify(variant.quiz))});`,
      );
    }
  }
});

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", ".wrangler");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "seed.sql");
writeFileSync(outFile, `${statements.join("\n")}\n`);
console.log(`Wrote ${outFile}`);
