import type { Topic } from "@wonderlab/shared";

export type TopicStore = {
  list(): Promise<Topic[]>;
  get(slug: string): Promise<Topic | undefined>;
};

export function memoryStore(topics: readonly Topic[]): TopicStore {
  return {
    async list() {
      return [...topics];
    },
    async get(slug) {
      return topics.find((topic) => topic.slug === slug);
    },
  };
}
