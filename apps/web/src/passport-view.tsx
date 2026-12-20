import { Link } from "react-router-dom";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  type Category,
  type Locale,
  type TopicSummary,
} from "@wonderlab/shared";
import { MILESTONE_COPY, UI } from "./copy.ts";
import { categoryStamps, milestones, type MilestoneId, type Passport } from "./passport.ts";

const ICONS: Record<Category | MilestoneId, string> = {
  science: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3",
  space: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6l-5.4 2.9 1.2-6-4.5-4.2 6.1-.7z",
  nature: "M5 19C5 10 11 5 20 4c0 9-5 15-15 15zM5 19l8-8",
  strange: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
  history: "M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9",
  human_body: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  summit: "M3 19l6-10 4 6 3-4 5 8z",
  "first-word": "M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z",
};

function CheckGlyph() {
  return (
    <svg className="check-glyph" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ExploredBadge({ locale }: { locale: Locale }) {
  return (
    <span className="explored-badge">
      <CheckGlyph />
      {UI[locale].explored}
    </span>
  );
}

function StampMark({ icon, earned }: { icon: string; earned: boolean }) {
  return (
    <svg className="stamp-mark" viewBox="0 0 48 48" width="52" height="52" aria-hidden="true" focusable="false">
      <circle className="stamp-ring" cx="24" cy="24" r="21" />
      <path className="stamp-icon" d={icon} transform="translate(12 12)" />
      {earned ? (
        <>
          <circle className="stamp-badge" cx="38" cy="38" r="9" />
          <path className="stamp-check" d="M34 38.5l3 3 5.5-6" />
        </>
      ) : null}
    </svg>
  );
}

function PinGlyph({ explored }: { explored: boolean }) {
  return (
    <svg
      className="pin-glyph"
      data-explored={explored ? "true" : "false"}
      viewBox="0 0 48 48"
      width="44"
      height="44"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse className="pin-shadow" cx="24" cy="44.5" rx="9" ry="2.5" />
      <path
        className="pin-body"
        d="M24 3C15.7 3 9 9.6 9 17.8 9 28.5 24 42 24 42s15-13.5 15-24.2C39 9.6 32.3 3 24 3z"
      />
      {explored ? (
        <path className="pin-check" d="M17.5 18l4.5 4.5 8.5-9" />
      ) : (
        <circle className="pin-dot" cx="24" cy="18" r="4.5" />
      )}
    </svg>
  );
}

export function CuriosityMap({
  locale,
  passport,
  topics,
}: {
  locale: Locale;
  passport: Passport;
  topics: readonly TopicSummary[];
}) {
  const t = UI[locale];
  const explored = new Set(passport.explored);
  return (
    <section className="curiosity-map" aria-labelledby="curiosity-map-title">
      <h3 id="curiosity-map-title">{t.curiosityMap}</h3>
      <p className="map-legend">
        <span>
          <PinGlyph explored />
          {t.explored}
        </span>
        <span>
          <PinGlyph explored={false} />
          {t.notExplored}
        </span>
      </p>
      <ul className="map-regions">
        {CATEGORIES.map((category) => {
          const regionTopics = topics.filter((topic) => topic.category === category);
          if (regionTopics.length === 0) return null;
          const count = regionTopics.filter((topic) => explored.has(topic.slug)).length;
          return (
            <li key={category} className="map-region">
              <h4>
                <span>{CATEGORY_LABELS[locale][category]}</span>
                <span className="map-count">
                  {count}/{regionTopics.length}
                </span>
              </h4>
              <ul className="map-pins">
                {regionTopics.map((topic) => {
                  const done = explored.has(topic.slug);
                  return (
                    <li key={topic.slug}>
                      <Link
                        to={`/topics/${topic.slug}`}
                        className="map-pin"
                        data-explored={done ? "true" : "false"}
                        aria-label={`${topic.title}, ${done ? t.explored : t.notExplored}`}
                      >
                        <PinGlyph explored={done} />
                        <span className="map-tip" aria-hidden="true">
                          {topic.title}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function CuriosityPassport({
  locale,
  passport,
  topics,
  wordsSaved,
}: {
  locale: Locale;
  passport: Passport;
  topics: readonly TopicSummary[];
  wordsSaved: number;
}) {
  const t = UI[locale];
  const stats = [
    [t.statExplored, passport.explored.length],
    [t.statClimbed, passport.climbed.length],
    [t.statWords, wordsSaved],
  ] as const;
  return (
    <section className="passport" aria-labelledby="passport-title">
      <h2 id="passport-title">{t.passport}</h2>
      <p className="passport-intro">{t.passportIntro}</p>
      <dl className="passport-stats">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <h3>{t.stamps}</h3>
      <ul className="stamps">
        {categoryStamps(passport, topics).map((stamp) => (
          <li key={stamp.category} className="stamp" data-earned={stamp.earned ? "true" : "false"}>
            <StampMark icon={ICONS[stamp.category]} earned={stamp.earned} />
            <span className="stamp-name">{CATEGORY_LABELS[locale][stamp.category]}</span>
            <span className="stamp-note">
              {stamp.earned ? t.stampEarned : t.stampWaiting} · {stamp.explored}/{stamp.total}
            </span>
          </li>
        ))}
        {milestones(passport, wordsSaved).map((milestone) => (
          <li key={milestone.id} className="stamp" data-earned={milestone.earned ? "true" : "false"}>
            <StampMark icon={ICONS[milestone.id]} earned={milestone.earned} />
            <span className="stamp-name">{MILESTONE_COPY[locale][milestone.id].name}</span>
            <span className="stamp-note">
              {milestone.earned ? t.stampEarned : MILESTONE_COPY[locale][milestone.id].hint}
            </span>
          </li>
        ))}
      </ul>
      <CuriosityMap locale={locale} passport={passport} topics={topics} />
    </section>
  );
}
