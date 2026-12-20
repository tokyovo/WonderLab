CREATE TABLE topics (
  slug TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  illustration_svg TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE topic_levels (
  slug TEXT NOT NULL,
  locale TEXT NOT NULL,
  level TEXT NOT NULL,
  title TEXT NOT NULL,
  dek TEXT NOT NULL,
  body TEXT NOT NULL,
  key_takeaways TEXT NOT NULL,
  did_you_know TEXT NOT NULL,
  quiz_json TEXT NOT NULL,
  PRIMARY KEY (slug, locale, level),
  FOREIGN KEY (slug) REFERENCES topics(slug)
);

CREATE INDEX idx_topics_category ON topics(category);
CREATE INDEX idx_topic_levels_locale_level ON topic_levels(locale, level);
