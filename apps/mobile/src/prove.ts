// The questions that end a wonder. Kids get the wonder's own two. From Explorer
// up there is one more: the quiz of that level's article.
import { getTopicBySlug, type DepthLevel, type PlayQuestion, type Wonder } from "@wonderlab/shared";

type ProveQuestions = readonly [PlayQuestion, PlayQuestion, ...PlayQuestion[]];

export function proveQuestions(wonder: Pick<Wonder, "slug" | "prove">, level: DepthLevel): ProveQuestions {
  const topic = level === "kids" ? null : getTopicBySlug(wonder.slug);
  if (!topic) return wonder.prove;
  const en = topic.content.en[level].quiz;
  const vi = topic.content.vi[level].quiz;
  const choice = (index: 0 | 1 | 2) => ({ en: en.choices[index], vi: vi.choices[index] });
  return [
    ...wonder.prove,
    {
      question: { en: en.question, vi: vi.question },
      choices: [choice(0), choice(1), choice(2)],
      correct: en.correctIndex,
      why: { en: en.explanation, vi: vi.explanation },
    },
  ];
}
