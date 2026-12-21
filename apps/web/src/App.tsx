import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  DEPTH_LABELS,
  DEPTH_LEVELS,
  FONT_SCALE_VALUES,
  nextDepthLevel,
  getRelatedTopics,
  recordVisit,
  TOPICS,
  type Category,
  type DepthLevel,
  type FontScale,
  type Locale,
  type Passport,
  type ReadingMode,
  type SavedWord,
  type Topic,
  type TopicSummary,
  type TryAtHome,
} from "@wonderlab/shared";
import { fetchDaily, fetchTopic, fetchTopics } from "./api.ts";
import { UI } from "./copy.ts";
import { ListenBar, useNarration } from "./listen-bar.tsx";
import { spokenIndex, type NarrationScript } from "./narration.ts";
import { readPassport, writePassport } from "./passport.ts";
import { CuriosityPassport, ExploredBadge } from "./passport-view.tsx";
import { renderShareCard, shareOrDownload, type ShareSize } from "./share.ts";
import {
  readFontScale,
  readHighContrast,
  readLevel,
  readLocale,
  readOfflineSlugs,
  readReadingMode,
  readSaved,
  readSavedWords,
  writeFontScale,
  writeHighContrast,
  writeLevel,
  writeLocale,
  writeOfflineSlugs,
  writeReadingMode,
  writeSaved,
  writeSavedWords,
} from "./storage.ts";
import { TopicWidget } from "./widgets.tsx";

type LoadState<T> =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; value: T; fallback: boolean };

function fillIllustration(svg: string): string {
  if (svg.includes("preserveAspectRatio=")) {
    return svg;
  }
  return svg.replace("<svg", '<svg preserveAspectRatio="xMidYMid slice"');
}

function Illustration({ svg, title }: { svg: string; title: string }) {
  return (
    <div
      className="illustration"
      role="img"
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: fillIllustration(svg) }}
    />
  );
}

function hasMoreToRight(strip: HTMLElement): boolean {
  return strip.scrollWidth - strip.clientWidth - strip.scrollLeft > 2;
}

function DepthLadder({
  locale,
  level,
  onChange,
}: {
  locale: Locale;
  level: DepthLevel;
  onChange: (level: DepthLevel) => void;
}) {
  const index = DEPTH_LEVELS.indexOf(level);
  const stripRef = useRef<HTMLDivElement>(null);
  const [moreToRight, setMoreToRight] = useState(false);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const observer = new ResizeObserver(() => setMoreToRight(hasMoreToRight(strip)));
    observer.observe(strip);
    for (const pill of strip.children) observer.observe(pill);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="depth-ladder">
      <label className="depth-slider">
        <span>{UI[locale].depth}</span>
        <input
          type="range"
          min={0}
          max={3}
          step={1}
          value={index}
          aria-valuetext={DEPTH_LABELS[locale][level]}
          onChange={(event) => {
            const next = DEPTH_LEVELS[Number(event.target.value)];
            if (next) onChange(next);
          }}
        />
      </label>
      <div
        ref={stripRef}
        className="depth-switcher"
        role="tablist"
        aria-label={UI[locale].depth}
        data-more={moreToRight ? "end" : undefined}
        onScroll={(event) => setMoreToRight(hasMoreToRight(event.currentTarget))}
      >
        {DEPTH_LEVELS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={item === level}
            className={`depth-pill depth-${item}${item === level ? " is-active" : ""}`}
            onClick={() => onChange(item)}
          >
            {DEPTH_LABELS[locale][item]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => readLocale());
  const [readingMode, setReadingMode] = useState<ReadingMode>(() => readReadingMode());
  const [level, setLevel] = useState<DepthLevel>(() => readLevel());
  const [saved, setSaved] = useState<string[]>(() => readSaved());
  const [words, setWords] = useState<SavedWord[]>(() => readSavedWords());
  const [fontScale, setFontScale] = useState<FontScale>(() => readFontScale());
  const [highContrast, setHighContrast] = useState(() => readHighContrast());
  const [comfortOpen, setComfortOpen] = useState(false);
  const [offline, setOffline] = useState<string[]>(() => readOfflineSlugs());
  const [passport, setPassport] = useState<Passport>(readPassport);

  useEffect(() => {
    writePassport(passport);
  }, [passport]);

  const recordTopicVisit = useCallback((slug: string, visitedLevel: DepthLevel) => {
    setPassport((current) => recordVisit(current, slug, visitedLevel));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    writeLocale(locale);
  }, [locale]);

  useEffect(() => {
    writeReadingMode(readingMode);
  }, [readingMode]);

  function changeReadingMode(mode: ReadingMode) {
    setReadingMode(mode);
    if (mode !== "parallel") {
      setLocale(mode);
    }
  }

  useEffect(() => {
    writeLevel(level);
  }, [level]);

  useEffect(() => {
    document.documentElement.style.setProperty("--font-scale", String(FONT_SCALE_VALUES[fontScale]));
    document.documentElement.dataset.font = fontScale;
    writeFontScale(fontScale);
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.dataset.contrast = highContrast ? "high" : "calm";
    writeHighContrast(highContrast);
  }, [highContrast]);

  function toggleSaved(slug: string) {
    setSaved((current) => {
      const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];
      writeSaved(next);
      return next;
    });
  }

  function saveWord(word: SavedWord) {
    setWords((current) => {
      if (current.some((item) => item.id === word.id && item.slug === word.slug)) {
        return current;
      }
      const next = [...current, word];
      writeSavedWords(next);
      return next;
    });
  }

  function saveOffline(slug: string) {
    setOffline((current) => {
      const next = current.includes(slug) ? current : [...current, slug];
      writeOfflineSlugs(next);
      return next;
    });
  }

  return (
    <div className={`app level-${level}${highContrast ? " high-contrast" : ""}`}>
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark">W</span>
          <span>
            <strong>{UI[locale].brand}</strong>
            <small>{UI[locale].tagline}</small>
          </span>
        </Link>
        <nav className="site-nav" aria-label={UI[locale].discover}>
          <NavLink to="/" end>
            {UI[locale].discover}
          </NavLink>
          <NavLink to="/saved">{UI[locale].saved}</NavLink>
        </nav>
        <div className="header-tools">
          <div className="lang-toggle" role="group" aria-label={UI[locale].language}>
            <button
              type="button"
              className={readingMode === "en" ? "is-active" : ""}
              onClick={() => changeReadingMode("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={readingMode === "vi" ? "is-active" : ""}
              onClick={() => changeReadingMode("vi")}
            >
              VI
            </button>
            <button
              type="button"
              className={readingMode === "parallel" ? "is-active" : ""}
              onClick={() => changeReadingMode("parallel")}
            >
              {UI[locale].parallel}
            </button>
          </div>
          <div className="comfort">
            <button
              type="button"
              className="comfort-toggle"
              aria-expanded={comfortOpen}
              onClick={() => setComfortOpen((open) => !open)}
            >
              {UI[locale].comfort}
            </button>
            {comfortOpen ? (
              <div className="comfort-panel" role="dialog" aria-label={UI[locale].comfort}>
                <p>{UI[locale].fontSize}</p>
                <div className="font-toggle" role="group" aria-label={UI[locale].fontSize}>
                  {(
                    [
                      ["a", "A"],
                      ["aplus", "A+"],
                      ["aplusplus", "A++"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={fontScale === value ? "is-active" : ""}
                      onClick={() => setFontScale(value)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className={highContrast ? "is-active" : ""}
                  onClick={() => setHighContrast((value) => !value)}
                >
                  {UI[locale].highContrast}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <DiscoverPage
              locale={locale}
              level={level}
              saved={saved}
              explored={passport.explored}
              onLevel={setLevel}
              onToggleSaved={toggleSaved}
            />
          }
        />
        <Route
          path="/saved"
          element={
            <SavedPage
              locale={locale}
              level={level}
              saved={saved}
              words={words}
              passport={passport}
              onLevel={setLevel}
            />
          }
        />
        <Route
          path="/topics/:slug"
          element={
            <ReaderPage
              locale={locale}
              readingMode={readingMode}
              level={level}
              saved={saved}
              words={words}
              offline={offline}
              onLevel={setLevel}
              onToggleSaved={toggleSaved}
              onSaveWord={saveWord}
              onSaveOffline={saveOffline}
              onVisit={recordTopicVisit}
              explored={passport.explored}
            />
          }
        />
      </Routes>
    </div>
  );
}

function DiscoverPage({
  locale,
  level,
  saved,
  explored,
  onLevel,
  onToggleSaved,
}: {
  locale: Locale;
  level: DepthLevel;
  saved: readonly string[];
  explored: readonly string[];
  onLevel: (level: DepthLevel) => void;
  onToggleSaved: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const requestKey = `${locale}:${level}:${category}:${query}`;
  const [state, setState] = useState<
    LoadState<{
      topics: TopicSummary[];
      daily: TopicSummary;
      prediction: Topic["prediction"];
    }> & { key: string }
  >({ kind: "loading", key: requestKey });
  const view = state.key === requestKey ? state : { kind: "loading" as const, key: requestKey };
  const [guess, setGuess] = useState<{ choice: number | null; revealed: boolean }>({
    choice: null,
    revealed: false,
  });

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetchTopics({
        locale,
        level,
        category: category === "all" ? undefined : category,
        q: query.trim() || undefined,
      }),
      fetchDaily(locale, level),
    ])
      .then(([list, daily]) => {
        if (cancelled) return;
        setState({
          kind: "ready",
          key: requestKey,
          fallback: list.source === "fallback" || daily.source === "fallback",
          value: { topics: list.topics, daily: daily.topic, prediction: daily.prediction },
        });
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        setState({
          kind: "error",
          key: requestKey,
          message: cause instanceof Error ? cause.message : UI[locale].error,
        });
      });
    return () => {
      cancelled = true;
    };
  }, [locale, level, category, query, requestKey]);

  return (
    <main className="page">
      <DepthLadder locale={locale} level={level} onChange={onLevel} />
      {view.kind === "loading" ? <p className="status">{UI[locale].loading}</p> : null}
      {view.kind === "error" ? <p className="status">{UI[locale].error}</p> : null}
      {view.kind === "ready" ? (
        <>
          {view.fallback ? <p className="banner">{UI[locale].fallback}</p> : null}
          <section className="hero">
            <p className="eyebrow">{UI[locale].today}</p>
            <Illustration
              svg={view.value.daily.illustrationSvg}
              title={view.value.daily.title}
            />
            <h1>{view.value.daily.title}</h1>
            <p>{view.value.daily.dek}</p>
            <GuessFirst
              locale={locale}
              slug={view.value.daily.slug}
              prediction={view.value.prediction[locale]}
              guess={guess}
              onGuess={setGuess}
            />
          </section>

          <label className="search">
            <span className="sr-only">{UI[locale].search}</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={UI[locale].search}
            />
          </label>

          <div className="pills">
            <button
              type="button"
              className={category === "all" ? "is-active" : ""}
              onClick={() => setCategory("all")}
            >
              {UI[locale].all}
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "is-active" : ""}
                onClick={() => setCategory(item)}
              >
                {CATEGORY_LABELS[locale][item]}
              </button>
            ))}
          </div>

          <section className="grid">
            {view.value.topics.map((topic) => (
              <article key={topic.slug} className="card">
                <Link to={`/topics/${topic.slug}`}>
                  <Illustration svg={topic.illustrationSvg} title={topic.title} />
                  <div className="card-meta">
                    <p className="eyebrow">{CATEGORY_LABELS[locale][topic.category]}</p>
                    {explored.includes(topic.slug) ? <ExploredBadge locale={locale} /> : null}
                  </div>
                  <h2>{topic.title}</h2>
                  <p>{topic.dek}</p>
                </Link>
                <button type="button" onClick={() => onToggleSaved(topic.slug)}>
                  {saved.includes(topic.slug) ? UI[locale].savedLabel : UI[locale].save}
                </button>
              </article>
            ))}
          </section>
        </>
      ) : null}
    </main>
  );
}

function GuessFirst({
  locale,
  slug,
  prediction,
  guess,
  onGuess,
}: {
  locale: Locale;
  slug: string;
  prediction: Topic["prediction"]["en"];
  guess: { choice: number | null; revealed: boolean };
  onGuess: (guess: { choice: number | null; revealed: boolean }) => void;
}) {
  return (
    <div className="guess-first">
      <h2>{UI[locale].guessFirst}</h2>
      <p>{prediction.question}</p>
      <div className="choices">
        {prediction.choices.map((choice, index) => (
          <button
            key={choice}
            type="button"
            className={guess.choice === index ? "is-active" : ""}
            onClick={() => onGuess({ choice: index, revealed: true })}
          >
            {choice}
          </button>
        ))}
      </div>
      {guess.revealed && guess.choice !== null ? (
        <p className={guess.choice === prediction.correctIndex ? "ok" : "bad"}>
          {guess.choice === prediction.correctIndex ? UI[locale].correct : UI[locale].incorrect}{" "}
          {prediction.explanation}
        </p>
      ) : null}
      <div className="guess-actions">
        <Link className="guess-primary" to={`/topics/${slug}`}>
          {guess.revealed ? UI[locale].diveIn : UI[locale].read}
        </Link>
        {!guess.revealed ? (
          <Link className="guess-secondary" to={`/topics/${slug}`}>
            {UI[locale].skipGuess}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function SavedPage({
  locale,
  level,
  saved,
  words,
  passport,
  onLevel,
}: {
  locale: Locale;
  level: DepthLevel;
  saved: readonly string[];
  words: readonly SavedWord[];
  passport: Passport;
  onLevel: (level: DepthLevel) => void;
}) {
  const [state, setState] = useState<LoadState<TopicSummary[]>>({ kind: "loading" });

  useEffect(() => {
    let cancelled = false;
    fetchTopics({ locale, level }).then((result) => {
      if (cancelled) return;
      setState({ kind: "ready", fallback: result.source === "fallback", value: result.topics });
    });
    return () => {
      cancelled = true;
    };
  }, [locale, level]);

  const savedTopics =
    state.kind === "ready" ? state.value.filter((topic) => saved.includes(topic.slug)) : [];

  return (
    <main className="page">
      <DepthLadder locale={locale} level={level} onChange={onLevel} />
      <h1>{UI[locale].saved}</h1>
      {state.kind === "ready" && savedTopics.length === 0 ? (
        <p className="status">{UI[locale].emptySaved}</p>
      ) : null}
      {state.kind === "ready" ? (
        <section className="grid">
          {savedTopics.map((topic) => (
            <article key={topic.slug} className="card">
              <Link to={`/topics/${topic.slug}`}>
                <Illustration svg={topic.illustrationSvg} title={topic.title} />
                {passport.explored.includes(topic.slug) ? <ExploredBadge locale={locale} /> : null}
                <h2>{topic.title}</h2>
                <p>{topic.dek}</p>
              </Link>
            </article>
          ))}
        </section>
      ) : null}
      <section className="science-words">
        <h2>{UI[locale].myWords}</h2>
        {words.length === 0 ? <p className="status">{UI[locale].emptyWords}</p> : null}
        <ul>
          {words.map((word) => (
            <li key={`${word.slug}:${word.id}`}>
              <strong>{word.termEn}</strong> / {word.termVi}
            </li>
          ))}
        </ul>
      </section>
      {state.kind === "ready" ? (
        <CuriosityPassport
          locale={locale}
          passport={passport}
          topics={state.value}
          wordsSaved={words.length}
        />
      ) : null}
    </main>
  );
}

function ReaderPage({
  locale,
  readingMode,
  level,
  saved,
  words,
  offline,
  onLevel,
  onToggleSaved,
  onSaveWord,
  onSaveOffline,
  onVisit,
  explored,
}: {
  locale: Locale;
  readingMode: ReadingMode;
  level: DepthLevel;
  saved: readonly string[];
  words: readonly SavedWord[];
  offline: readonly string[];
  onLevel: (level: DepthLevel) => void;
  onToggleSaved: (slug: string) => void;
  onSaveWord: (word: SavedWord) => void;
  onSaveOffline: (slug: string) => void;
  onVisit: (slug: string, level: DepthLevel) => void;
  explored: readonly string[];
}) {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const requestKey = `${slug}:${locale}`;
  const [state, setState] = useState<LoadState<Topic> & { key: string }>({
    kind: "loading",
    key: requestKey,
  });
  const view = state.key === requestKey ? state : { kind: "loading" as const, key: requestKey };
  const [quiz, setQuiz] = useState({
    key: `${requestKey}:${level}`,
    choice: null as number | null,
    checked: false,
  });
  const quizView =
    quiz.key === `${requestKey}:${level}`
      ? quiz
      : { key: `${requestKey}:${level}`, choice: null, checked: false };
  const [flipped, setFlipped] = useState(false);
  const [openTerm, setOpenTerm] = useState<string | null>(null);
  const [coRead, setCoRead] = useState(false);
  const [childLocale, setChildLocale] = useState<Locale>(locale);
  const [adultLocale, setAdultLocale] = useState<Locale>(locale === "en" ? "vi" : "en");
  const [shareSize, setShareSize] = useState<ShareSize>("story");

  useEffect(() => {
    let cancelled = false;
    fetchTopic(slug)
      .then((result) => {
        if (cancelled) return;
        setState({
          kind: "ready",
          key: requestKey,
          fallback: result.source === "fallback",
          value: result.topic,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setState({ kind: "error", key: requestKey, message: UI[locale].error });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [slug, locale, requestKey]);

  const variant = view.kind === "ready" ? view.value.content[locale][level] : null;
  const visitedSlug = view.kind === "ready" ? view.value.slug : null;

  useEffect(() => {
    if (visitedSlug) onVisit(visitedSlug, level);
  }, [visitedSlug, level, onVisit]);

  if (view.kind === "loading") {
    return (
      <main className="page">
        <p className="status">{UI[locale].loading}</p>
      </main>
    );
  }
  if (view.kind === "error" || !variant) {
    return (
      <main className="page">
        <p className="status">{UI[locale].error}</p>
      </main>
    );
  }

  const topic = view.value;
  const isSaved = saved.includes(topic.slug);
  const next = nextDepthLevel(level);
  const related = getRelatedTopics(topic.slug, TOPICS, explored);
  const tryAtHome =
    level === "kids" || level === "explorer" ? topic.content[locale][level].tryAtHome : null;
  const openQuestions = level === "deep_dive" ? topic.content[locale].deep_dive.openQuestions : null;

  return (
    <main className="page reader">
      <div className="reader-toolbar">
        <button type="button" onClick={() => navigate(-1)}>
          {UI[locale].back}
        </button>
        <button type="button" onClick={() => onToggleSaved(topic.slug)}>
          {isSaved ? UI[locale].savedLabel : UI[locale].save}
        </button>
        <button type="button" onClick={() => onSaveOffline(topic.slug)}>
          {offline.includes(topic.slug) ? UI[locale].savedOffline : UI[locale].saveOffline}
        </button>
        <button type="button" className={coRead ? "is-active" : ""} onClick={() => setCoRead((v) => !v)}>
          {UI[locale].coread}
        </button>
      </div>
      <div className="sticky-depth">
        <DepthLadder locale={locale} level={level} onChange={onLevel} />
      </div>
      {view.fallback ? <p className="banner">{UI[locale].fallback}</p> : null}
      <Illustration svg={topic.illustrationSvg} title={variant.title} />
      <p className="eyebrow">{CATEGORY_LABELS[locale][topic.category]}</p>
      <NarratedBody
        key={`${topic.slug}:${locale}:${level}:${readingMode}:${coRead ? childLocale : "solo"}`}
        topic={topic}
        locale={locale}
        level={level}
        view={coRead ? "coread" : readingMode === "parallel" ? "parallel" : "single"}
        childLocale={childLocale}
        adultLocale={adultLocale}
        onChildLocale={setChildLocale}
        onAdultLocale={setAdultLocale}
      />

      {topic.widgetId ? <TopicWidget widgetId={topic.widgetId} locale={locale} /> : null}

      <section className="vocab">
        <h2>{UI[locale].vocab}</h2>
        <div className="chips">
          {topic.vocabulary.map((term) => {
            const savedWord = words.some((word) => word.slug === topic.slug && word.id === term.id);
            const open = openTerm === term.id;
            return (
              <div key={term.id} className="chip-wrap">
                <button
                  type="button"
                  className="chip"
                  onClick={() => setOpenTerm(open ? null : term.id)}
                >
                  {term.term[locale]}
                </button>
                {open ? (
                  <div className="chip-peek">
                    <p>
                      <strong>{term.term.en}</strong> / {term.term.vi}
                    </p>
                    <p>{term.explanation[locale]}</p>
                    <button
                      type="button"
                      onClick={() =>
                        onSaveWord({
                          id: term.id,
                          slug: topic.slug,
                          termEn: term.term.en,
                          termVi: term.term.vi,
                        })
                      }
                    >
                      {savedWord ? UI[locale].savedWord : UI[locale].saveWord}
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {tryAtHome ? <TryAtHomeCard locale={locale} value={tryAtHome} /> : null}

      <section className="takeaways">
        <h2>{UI[locale].takeaways}</h2>
        <ul>
          {variant.keyTakeaways.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {next ? (
          <button type="button" className="climb" onClick={() => onLevel(next)}>
            {UI[locale].climb}
          </button>
        ) : null}
      </section>
      <aside className="callout">
        <h2>{UI[locale].didYouKnow}</h2>
        <p>{variant.didYouKnow}</p>
        <div className={`myth-card${flipped ? " is-flipped" : ""}`}>
          <p className="eyebrow">{flipped ? UI[locale].reality : UI[locale].myth}</p>
          <p>{flipped ? topic.mythReality[locale].reality : topic.mythReality[locale].myth}</p>
          <button type="button" onClick={() => setFlipped((value) => !value)}>
            {flipped ? UI[locale].flipBack : UI[locale].flipMyth}
          </button>
        </div>
      </aside>
      {openQuestions ? (
        <section className="open-questions">
          <h2>{UI[locale].openQuestions}</h2>
          <ul>
            {openQuestions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="quiz">
        <h2>{UI[locale].quiz}</h2>
        <p>{variant.quiz.question}</p>
        <div className="choices">
          {variant.quiz.choices.map((item, index) => (
            <button
              key={item}
              type="button"
              className={quizView.choice === index ? "is-active" : ""}
              onClick={() => {
                setQuiz({ key: `${requestKey}:${level}`, choice: index, checked: false });
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="check"
          disabled={quizView.choice === null}
          onClick={() =>
            setQuiz({ key: `${requestKey}:${level}`, choice: quizView.choice, checked: true })
          }
        >
          {UI[locale].check}
        </button>
        {quizView.checked && quizView.choice !== null ? (
          <p className={quizView.choice === variant.quiz.correctIndex ? "ok" : "bad"}>
            {quizView.choice === variant.quiz.correctIndex
              ? UI[locale].correct
              : UI[locale].incorrect}{" "}
            {variant.quiz.explanation}
          </p>
        ) : null}
      </section>
      <section className="share-card">
        <h2>{UI[locale].share}</h2>
        <div className="choices">
          <button
            type="button"
            className={shareSize === "story" ? "is-active" : ""}
            onClick={() => setShareSize("story")}
          >
            {UI[locale].shareStory}
          </button>
          <button
            type="button"
            className={shareSize === "square" ? "is-active" : ""}
            onClick={() => setShareSize("square")}
          >
            {UI[locale].shareSquare}
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            void renderShareCard(topic, shareSize).then((blob) =>
              shareOrDownload(blob, `${topic.slug}-${shareSize}.png`),
            );
          }}
        >
          {UI[locale].download}
        </button>
      </section>
      <section className="related" data-testid="related-wonders-section" aria-labelledby="related-wonders-title">
        <h2 id="related-wonders-title">{UI[locale].keepExploring}</h2>
        <ul className="related-list">
          {related.map((item) => {
            const copy = item.content[locale][level];
            return (
              <li key={item.slug}>
                {/* Changing the slug unmounts NarratedBody, which cancels any speech. */}
                <Link
                  className="related-card"
                  to={`/topics/${item.slug}`}
                  data-testid={`related-wonder-card-${item.slug}`}
                  onClick={() => window.scrollTo({ top: 0 })}
                >
                  <span
                    className="illustration"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: fillIllustration(item.illustrationSvg) }}
                  />
                  <span className="related-text">
                    <span className="eyebrow">{CATEGORY_LABELS[locale][item.category]}</span>
                    <span className="related-title">{copy.title}</span>
                    {explored.includes(item.slug) ? <ExploredBadge locale={locale} /> : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

type BodyView = "single" | "parallel" | "coread";

function speakingAttr(index: number, spoken: number | null): "true" | undefined {
  return index === spoken ? "true" : undefined;
}

// Keyed by ReaderPage on slug, locale, level, and view, so any of those
// changing unmounts this body and its cleanup cancels speech.
function NarratedBody({
  topic,
  locale,
  level,
  view,
  childLocale,
  adultLocale,
  onChildLocale,
  onAdultLocale,
}: {
  topic: Topic;
  locale: Locale;
  level: DepthLevel;
  view: BodyView;
  childLocale: Locale;
  adultLocale: Locale;
  onChildLocale: (locale: Locale) => void;
  onAdultLocale: (locale: Locale) => void;
}) {
  const scriptLocale = view === "coread" ? childLocale : locale;
  const body = topic.content[scriptLocale][view === "coread" ? "kids" : level].body;
  const script = useMemo<NarrationScript>(
    () => ({ locale: scriptLocale, paragraphs: body.split("\n\n") }),
    [scriptLocale, body],
  );
  const narration = useNarration(script);
  const spoken = spokenIndex(narration.state);
  const playingIndex = narration.state.status === "playing" ? narration.state.index : null;

  useEffect(() => {
    if (playingIndex === null) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .querySelector("[data-speaking='true']")
      ?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }, [playingIndex]);

  const listenBar = <ListenBar locale={locale} narration={narration} />;

  if (view === "coread") {
    return (
      <>
        {listenBar}
        <CoReadPanel
          topic={topic}
          uiLocale={locale}
          childLocale={childLocale}
          adultLocale={adultLocale}
          onChildLocale={onChildLocale}
          onAdultLocale={onAdultLocale}
          spoken={spoken}
        />
      </>
    );
  }
  if (view === "parallel") {
    return (
      <ParallelBody
        topic={topic}
        level={level}
        listenBar={listenBar}
        spoken={{ locale, index: spoken }}
      />
    );
  }
  const variant = topic.content[locale][level];
  return (
    <>
      <h1>{variant.title}</h1>
      <p className="preview">
        <strong>{UI[locale].preview}:</strong> {variant.previewQuestion}
      </p>
      <p className="dek">{variant.dek}</p>
      {listenBar}
      {script.paragraphs.map((paragraph, index) => (
        <p key={index} data-speaking={speakingAttr(index, spoken)}>
          {paragraph}
        </p>
      ))}
    </>
  );
}

function ParallelBody({
  topic,
  level,
  listenBar,
  spoken,
}: {
  topic: Topic;
  level: DepthLevel;
  listenBar: ReactNode;
  spoken: { locale: Locale; index: number | null };
}) {
  const en = topic.content.en[level];
  const vi = topic.content.vi[level];
  const enParas = en.body.split("\n\n");
  const viParas = vi.body.split("\n\n");
  const count = Math.max(enParas.length, viParas.length);
  const enSpoken = spoken.locale === "en" ? spoken.index : null;
  const viSpoken = spoken.locale === "vi" ? spoken.index : null;
  return (
    <div className="parallel" data-reading-mode="parallel">
      <div>
        <h1>{en.title}</h1>
        <p className="preview">{en.previewQuestion}</p>
        <p className="dek">{en.dek}</p>
      </div>
      <div>
        <h1>{vi.title}</h1>
        <p className="preview">{vi.previewQuestion}</p>
        <p className="dek">{vi.dek}</p>
      </div>
      <div className="parallel-listen">{listenBar}</div>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="parallel-row">
          <p data-speaking={speakingAttr(index, enSpoken)}>{enParas[index] ?? ""}</p>
          <p data-speaking={speakingAttr(index, viSpoken)}>{viParas[index] ?? ""}</p>
        </div>
      ))}
    </div>
  );
}

function CoReadPanel({
  topic,
  uiLocale,
  childLocale,
  adultLocale,
  onChildLocale,
  onAdultLocale,
  spoken,
}: {
  topic: Topic;
  uiLocale: Locale;
  childLocale: Locale;
  adultLocale: Locale;
  onChildLocale: (locale: Locale) => void;
  onAdultLocale: (locale: Locale) => void;
  spoken: number | null;
}) {
  const kids = topic.content[childLocale].kids;
  const adult = topic.content[adultLocale].adult;
  return (
    <section className="coread" data-coread="on">
      <div className="coread-col">
        <div className="lang-toggle">
          <span>{UI[uiLocale].childRead}</span>
          <button type="button" className={childLocale === "en" ? "is-active" : ""} onClick={() => onChildLocale("en")}>
            EN
          </button>
          <button type="button" className={childLocale === "vi" ? "is-active" : ""} onClick={() => onChildLocale("vi")}>
            VI
          </button>
        </div>
        <h1>{kids.title}</h1>
        {kids.body.split("\n\n").map((paragraph, index) => (
          <p key={index} data-speaking={speakingAttr(index, spoken)}>
            {paragraph}
          </p>
        ))}
      </div>
      <div className="coread-col">
        <div className="lang-toggle">
          <span>{UI[uiLocale].adultRead}</span>
          <button type="button" className={adultLocale === "en" ? "is-active" : ""} onClick={() => onAdultLocale("en")}>
            EN
          </button>
          <button type="button" className={adultLocale === "vi" ? "is-active" : ""} onClick={() => onAdultLocale("vi")}>
            VI
          </button>
        </div>
        <h2>{adult.title}</h2>
        {adult.body.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h3>{UI[uiLocale].prompts}</h3>
        <ul>
          {topic.coReadPrompts[adultLocale].map((prompt) => (
            <li key={prompt}>{prompt}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TryAtHomeCard({ locale, value }: { locale: Locale; value: TryAtHome }) {
  return (
    <section className="try-home">
      <h2>{UI[locale].tryAtHome}</h2>
      <h3>{value.title}</h3>
      <p>{UI[locale].materials}</p>
      <ul>
        {value.materials.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>{UI[locale].steps}</p>
      <ol>
        {value.steps.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </section>
  );
}