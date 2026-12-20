import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  DEPTH_LABELS,
  DEPTH_LEVELS,
  type Category,
  type DepthLevel,
  type Locale,
  type Topic,
  type TopicSummary,
} from "@wonderlab/shared";
import { fetchDaily, fetchTopic, fetchTopics } from "./api.ts";
import { UI } from "./copy.ts";
import {
  readLevel,
  readLocale,
  readSaved,
  writeLevel,
  writeLocale,
  writeSaved,
} from "./storage.ts";

type LoadState<T> =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; value: T; fallback: boolean };

function Illustration({ svg, title }: { svg: string; title: string }) {
  return (
    <div
      className="illustration"
      role="img"
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

function DepthSwitcher({
  locale,
  level,
  onChange,
}: {
  locale: Locale;
  level: DepthLevel;
  onChange: (level: DepthLevel) => void;
}) {
  return (
    <div className="depth-switcher" role="tablist" aria-label={UI[locale].depth}>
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
  );
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => readLocale());
  const [level, setLevel] = useState<DepthLevel>(() => readLevel());
  const [saved, setSaved] = useState<string[]>(() => readSaved());

  useEffect(() => {
    document.documentElement.lang = locale;
    writeLocale(locale);
  }, [locale]);

  useEffect(() => {
    writeLevel(level);
  }, [level]);

  function toggleSaved(slug: string) {
    setSaved((current) => {
      const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];
      writeSaved(next);
      return next;
    });
  }

  return (
    <div className={`app level-${level}`}>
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
        <div className="lang-toggle" role="group" aria-label={UI[locale].language}>
          <button
            type="button"
            className={locale === "en" ? "is-active" : ""}
            onClick={() => setLocale("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={locale === "vi" ? "is-active" : ""}
            onClick={() => setLocale("vi")}
          >
            VI
          </button>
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
              onLevel={setLevel}
              onToggleSaved={toggleSaved}
            />
          }
        />
        <Route
          path="/saved"
          element={
            <SavedPage locale={locale} level={level} saved={saved} onLevel={setLevel} />
          }
        />
        <Route
          path="/topics/:slug"
          element={
            <ReaderPage
              locale={locale}
              level={level}
              saved={saved}
              onLevel={setLevel}
              onToggleSaved={toggleSaved}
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
  onLevel,
  onToggleSaved,
}: {
  locale: Locale;
  level: DepthLevel;
  saved: readonly string[];
  onLevel: (level: DepthLevel) => void;
  onToggleSaved: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const requestKey = `${locale}:${level}:${category}:${query}`;
  const [state, setState] = useState<
    LoadState<{ topics: TopicSummary[]; daily: TopicSummary }> & { key: string }
  >({ kind: "loading", key: requestKey });
  const view = state.key === requestKey ? state : { kind: "loading" as const, key: requestKey };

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
          value: { topics: list.topics, daily: daily.topic },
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
      <DepthSwitcher locale={locale} level={level} onChange={onLevel} />
      {view.kind === "loading" ? <p className="status">{UI[locale].loading}</p> : null}
      {view.kind === "error" ? <p className="status">{UI[locale].error}</p> : null}
      {view.kind === "ready" ? (
        <>
          {view.fallback ? <p className="banner">{UI[locale].fallback}</p> : null}
          <Link to={`/topics/${view.value.daily.slug}`} className="hero">
            <p className="eyebrow">{UI[locale].today}</p>
            <Illustration
              svg={view.value.daily.illustrationSvg}
              title={view.value.daily.title}
            />
            <h1>{view.value.daily.title}</h1>
            <p>{view.value.daily.dek}</p>
            <span className="hero-cta">{UI[locale].read}</span>
          </Link>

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
                  <p className="eyebrow">{CATEGORY_LABELS[locale][topic.category]}</p>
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

function SavedPage({
  locale,
  level,
  saved,
  onLevel,
}: {
  locale: Locale;
  level: DepthLevel;
  saved: readonly string[];
  onLevel: (level: DepthLevel) => void;
}) {
  const [state, setState] = useState<LoadState<TopicSummary[]>>({ kind: "loading" });

  useEffect(() => {
    let cancelled = false;
    fetchTopics({ locale, level }).then((result) => {
      if (cancelled) return;
      setState({
        kind: "ready",
        fallback: result.source === "fallback",
        value: result.topics.filter((topic) => saved.includes(topic.slug)),
      });
    });
    return () => {
      cancelled = true;
    };
  }, [locale, level, saved]);

  return (
    <main className="page">
      <DepthSwitcher locale={locale} level={level} onChange={onLevel} />
      <h1>{UI[locale].saved}</h1>
      {state.kind === "ready" && state.value.length === 0 ? (
        <p className="status">{UI[locale].emptySaved}</p>
      ) : null}
      {state.kind === "ready" ? (
        <section className="grid">
          {state.value.map((topic) => (
            <article key={topic.slug} className="card">
              <Link to={`/topics/${topic.slug}`}>
                <Illustration svg={topic.illustrationSvg} title={topic.title} />
                <h2>{topic.title}</h2>
                <p>{topic.dek}</p>
              </Link>
            </article>
          ))}
        </section>
      ) : null}
    </main>
  );
}

function ReaderPage({
  locale,
  level,
  saved,
  onLevel,
  onToggleSaved,
}: {
  locale: Locale;
  level: DepthLevel;
  saved: readonly string[];
  onLevel: (level: DepthLevel) => void;
  onToggleSaved: (slug: string) => void;
}) {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const requestKey = `${slug}:${locale}`;
  const [state, setState] = useState<LoadState<Topic> & { key: string }>({
    kind: "loading",
    key: requestKey,
  });
  const view = state.key === requestKey ? state : { kind: "loading" as const, key: requestKey };
  const [quiz, setQuiz] = useState({ key: `${requestKey}:${level}`, choice: null as number | null, checked: false });
  const quizView =
    quiz.key === `${requestKey}:${level}`
      ? quiz
      : { key: `${requestKey}:${level}`, choice: null, checked: false };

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
  const paragraphs = useMemo(
    () => (variant ? variant.body.split("\n\n") : []),
    [variant],
  );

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

  return (
    <main className="page reader">
      <div className="reader-toolbar">
        <button type="button" onClick={() => navigate(-1)}>
          {UI[locale].back}
        </button>
        <button type="button" onClick={() => onToggleSaved(topic.slug)}>
          {isSaved ? UI[locale].savedLabel : UI[locale].save}
        </button>
      </div>
      <div className="sticky-depth">
        <DepthSwitcher locale={locale} level={level} onChange={onLevel} />
      </div>
      {view.fallback ? <p className="banner">{UI[locale].fallback}</p> : null}
      <Illustration svg={topic.illustrationSvg} title={variant.title} />
      <p className="eyebrow">{CATEGORY_LABELS[locale][topic.category]}</p>
      <h1>{variant.title}</h1>
      <p className="dek">{variant.dek}</p>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <section className="takeaways">
        <h2>{UI[locale].takeaways}</h2>
        <ul>
          {variant.keyTakeaways.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <aside className="callout">
        <h2>{UI[locale].didYouKnow}</h2>
        <p>{variant.didYouKnow}</p>
      </aside>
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
    </main>
  );
}
