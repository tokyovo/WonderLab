import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TOPICS, getTopicBySlug } from "@wonderlab/shared";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.tsx";
import { FakeUtterance, createFakeSpeech, fakeVoice } from "./test-speech.ts";

function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("WonderLab UI", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("offline");
      }),
    );
  });

  it("keeps Discover and Saved in the header", async () => {
    renderApp();
    expect(await screen.findByRole("link", { name: "Discover" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Saved" })).toBeInTheDocument();
    expect(document.querySelector(".bottom-nav")).toBeNull();
  });

  it("switches the interface and articles between English and Vietnamese", async () => {
    const user = userEvent.setup();
    renderApp();
    expect(await screen.findByText("Today's Wonder")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "VI" }));
    expect(await screen.findByText("Kỳ diệu hôm nay")).toBeInTheDocument();
    expect(localStorage.getItem("wonderlab.locale")).toBe("vi");
  });

  it("switches all four depth levels on the feed and persists the last level", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText("Today's Wonder");
    await user.click(screen.getByRole("tab", { name: "Kids 6–9" }));
    expect(screen.getByRole("tab", { name: "Kids 6–9" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await user.click(screen.getByRole("tab", { name: "Explorer 10–14" }));
    await user.click(screen.getByRole("tab", { name: "Deep Dive" }));
    expect(screen.getByRole("tab", { name: "Deep Dive" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(localStorage.getItem("wonderlab.level")).toBe("deep_dive");
  });

  it("filters by category and search", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText("Today's Wonder");
    await user.click(screen.getByRole("button", { name: "History" }));
    // Today's Wonder can be the same topic, so match the card heading only.
    expect(
      await screen.findByRole("heading", { level: 2, name: "How the Great Pyramid was built" }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "All" }));
    await user.type(screen.getByPlaceholderText("Search wonders"), "octopus");
    expect(
      await screen.findByRole("heading", { level: 2, name: "Octopus color change and RNA recoding" }),
    ).toBeInTheDocument();
  });

  it("bookmarks a topic into Saved", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText("Today's Wonder");
    const saveButtons = await screen.findAllByRole("button", { name: "Save" });
    await user.click(saveButtons[0]!);
    await user.click(screen.getByRole("link", { name: "Saved" }));
    expect(await screen.findByRole("heading", { name: "Saved" })).toBeInTheDocument();
    expect(screen.queryByText("No saved wonders yet. Bookmark a topic to keep it here.")).toBeNull();
  });

  it("runs the quick check quiz on a topic", async () => {
    const user = userEvent.setup();
    renderApp("/topics/why-the-sky-is-blue");
    expect(await screen.findByText("Why the sky is blue and sunsets turn red")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Kids 6–9" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: "Why is the sky blue?" }),
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Air scatters blue light toward our eyes" }),
    );
    await user.click(screen.getByRole("button", { name: "Check answer" }));
    expect(await screen.findByText(/Yes. That's it./)).toBeInTheDocument();
  });

  it("asks a guess-first prediction on Today's Wonder", async () => {
    renderApp();
    expect(await screen.findByText("Guess first")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read this wonder" })).toHaveClass("guess-primary");
    expect(screen.getByRole("link", { name: "Skip and read now" })).toHaveClass("guess-secondary");
  });

  it("does not list the retired duplicate sky topic", async () => {
    renderApp();
    await screen.findByText("Today's Wonder");
    expect(screen.queryByRole("link", { name: /why-is-the-sky-blue/i })).toBeNull();
    expect(document.querySelector('a[href="/topics/why-is-the-sky-blue"]')).toBeNull();
  });

  it("saves a bilingual science word from a chip", async () => {
    const user = userEvent.setup();
    renderApp("/topics/why-the-sky-is-blue");
    expect(await screen.findByRole("heading", { name: "Science words" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Rayleigh scattering" }));
    await user.click(screen.getByRole("button", { name: "Save word" }));
    await user.click(screen.getByRole("link", { name: "Saved" }));
    expect(await screen.findByText("My Science Words")).toBeInTheDocument();
    expect(screen.getByText(/Rayleigh scattering/)).toBeInTheDocument();
  });

  it("shows parallel English and Vietnamese reading", async () => {
    const user = userEvent.setup();
    renderApp("/topics/pho-broth-chemistry");
    await screen.findByRole("heading", { name: /Phở broth/i });
    await user.click(screen.getByRole("button", { name: "EN + VI" }));
    expect(document.querySelector("[data-reading-mode='parallel']")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: getTopicBySlug("pho-broth-chemistry")?.content.vi.adult.title ?? "missing title" }),
    ).toBeInTheDocument();
  });

  it("opens co-read mode with independent language toggles", async () => {
    const user = userEvent.setup();
    renderApp("/topics/tet-lunar-calendar");
    await screen.findByRole("heading", { name: /Tết lunisolar|How the Tết/i });
    await user.click(screen.getByRole("button", { name: "Co-read mode" }));
    expect(document.querySelector("[data-coread='on']")).toBeTruthy();
    expect(screen.getByText("Talk together")).toBeInTheDocument();
  });

  it("renders the matching SVG widget on a topic", async () => {
    renderApp("/topics/how-do-rockets-launch");
    expect(await screen.findByText("Thrust versus mass")).toBeInTheDocument();
    expect(document.querySelector("[data-widget='rocket-thrust']")).toBeTruthy();
  });

  it("opens reading comfort controls for font size and contrast", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText("Today's Wonder");
    await user.click(screen.getByRole("button", { name: "Reading comfort" }));
    await user.click(screen.getByRole("button", { name: "A++" }));
    expect(document.documentElement.dataset.font).toBe("aplusplus");
    await user.click(screen.getByRole("button", { name: "Calm high contrast" }));
    expect(document.documentElement.dataset.contrast).toBe("high");
  });

  it("shows the bilingual Listen bar with a fallback when the browser cannot speak", async () => {
    const user = userEvent.setup();
    renderApp("/topics/why-the-sky-is-blue");
    const bar = await screen.findByRole("region", { name: "Listen" });
    expect(within(bar).getByRole("button", { name: "Play" })).toBeDisabled();
    expect(within(bar).getByRole("button", { name: "Pause" })).toBeDisabled();
    expect(within(bar).getByRole("button", { name: "Stop" })).toBeDisabled();
    expect(within(bar).getByRole("combobox", { name: "Speed" })).toBeInTheDocument();
    expect(within(bar).getByRole("status")).toHaveTextContent(
      "Read-aloud isn't available in this browser.",
    );
    await user.click(screen.getByRole("button", { name: "VI" }));
    const viBar = await screen.findByRole("region", { name: "Nghe đọc" });
    expect(within(viBar).getByRole("button", { name: "Phát" })).toBeInTheDocument();
    expect(within(viBar).getByRole("button", { name: "Tạm dừng" })).toBeInTheDocument();
    expect(within(viBar).getByRole("button", { name: "Dừng" })).toBeInTheDocument();
    expect(within(viBar).getByRole("combobox", { name: "Tốc độ" })).toBeInTheDocument();
  });

  it("reads a topic aloud paragraph by paragraph and stops when the depth changes", async () => {
    const speech = createFakeSpeech([fakeVoice("en-US")]);
    vi.stubGlobal("speechSynthesis", speech.synth);
    vi.stubGlobal("SpeechSynthesisUtterance", FakeUtterance);
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    try {
      const user = userEvent.setup();
      renderApp("/topics/why-the-sky-is-blue");
      const bar = await screen.findByRole("region", { name: "Listen" });
      await user.click(within(bar).getByRole("button", { name: "Play" }));
      const first = speech.spoken[0]!.text;
      expect(screen.getByText(first)).toHaveAttribute("data-speaking", "true");
      expect(within(bar).getByRole("status")).toHaveTextContent(/^Reading paragraph 1\//);
      expect(scrollIntoView).toHaveBeenCalled();

      act(() => speech.spoken[0]!.onend?.());
      expect(screen.getByText(speech.spoken[1]!.text)).toHaveAttribute("data-speaking", "true");
      expect(screen.getByText(first)).not.toHaveAttribute("data-speaking");

      await user.selectOptions(within(bar).getByRole("combobox", { name: "Speed" }), "1.25");
      expect(speech.spoken.at(-1)?.rate).toBe(1.25);
      expect(localStorage.getItem("wonderlab.narrationRate")).toBe("1.25");

      await user.click(within(bar).getByRole("button", { name: "Pause" }));
      expect(within(bar).getByRole("button", { name: "Pause" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await user.click(within(bar).getByRole("button", { name: "Play" }));

      const cancels = speech.synth.cancel.mock.calls.length;
      await user.click(screen.getByRole("tab", { name: "Kids 6–9" }));
      expect(speech.synth.cancel.mock.calls.length).toBeGreaterThan(cancels);
      expect(document.querySelector("[data-speaking='true']")).toBeNull();
      const utterances = speech.spoken.length;
      act(() => speech.spoken.at(-1)!.onend?.());
      expect(speech.spoken).toHaveLength(utterances);
      expect(document.querySelector("[data-speaking='true']")).toBeNull();

      await user.click(screen.getByRole("button", { name: "Play" }));
      expect(document.querySelector("[data-speaking='true']")).not.toBeNull();
      await user.click(screen.getByRole("button", { name: "EN + VI" }));
      expect(document.querySelector("[data-reading-mode='parallel']")).not.toBeNull();
      expect(document.querySelector("[data-speaking='true']")).toBeNull();
    } finally {
      vi.unstubAllGlobals();
      delete (Element.prototype as Partial<Element>).scrollIntoView;
    }
  });

  it("offers Keep Exploring cards that open the next topic and stop narration", async () => {
    const speech = createFakeSpeech([fakeVoice("en-US")]);
    vi.stubGlobal("speechSynthesis", speech.synth);
    vi.stubGlobal("SpeechSynthesisUtterance", FakeUtterance);
    vi.stubGlobal("scrollTo", vi.fn());
    Element.prototype.scrollIntoView = vi.fn();
    try {
      const user = userEvent.setup();
      renderApp("/topics/why-do-cats-purr");
      const section = await screen.findByTestId("related-wonders-section");
      expect(within(section).getByRole("heading", { name: "Keep Exploring" })).toBeInTheDocument();
      const cards = within(section).getAllByRole("link");
      expect(cards).toHaveLength(3);
      // Cats is Nature; unexplored Nature topics come first, curated order wins.
      expect(cards[0]).toHaveAttribute("data-testid", "related-wonder-card-octopus-rna-and-color");
      expect(section.querySelector("[data-testid='related-wonder-card-why-do-cats-purr']")).toBeNull();

      const bar = screen.getByRole("region", { name: "Listen" });
      await user.click(within(bar).getByRole("button", { name: "Play" }));
      expect(document.querySelector("[data-speaking='true']")).not.toBeNull();
      const cancels = speech.synth.cancel.mock.calls.length;

      await user.click(cards[0]!);
      expect(
        await screen.findByRole("heading", { level: 1, name: "Octopus color change and RNA recoding" }),
      ).toBeInTheDocument();
      expect(speech.synth.cancel.mock.calls.length).toBeGreaterThan(cancels);
      expect(document.querySelector("[data-speaking='true']")).toBeNull();
      // The cat topic is now explored, so it is not first among Nature picks.
      const next = await screen.findByTestId("related-wonders-section");
      expect(within(next).getAllByRole("link")[0]).not.toHaveAttribute(
        "data-testid",
        "related-wonder-card-why-do-cats-purr",
      );
    } finally {
      vi.unstubAllGlobals();
      delete (Element.prototype as Partial<Element>).scrollIntoView;
    }
  });

  it("shows the Curiosity Passport and map on Saved, marking explored topics", async () => {
    const user = userEvent.setup();
    renderApp("/topics/why-the-sky-is-blue");
    await screen.findByRole("region", { name: "Listen" });
    await user.click(screen.getByRole("link", { name: "Saved" }));
    expect(await screen.findByRole("heading", { name: "Curiosity Passport" })).toBeInTheDocument();
    expect(screen.getByText("Wonders explored").nextElementSibling).toHaveTextContent("1");
    expect(screen.getByText("Levels climbed").nextElementSibling).toHaveTextContent("1");

    const map = screen.getByRole("region", { name: "Curiosity Map" });
    const pins = within(map).getAllByRole("link");
    expect(pins).toHaveLength(TOPICS.length);
    const explored = pins.filter((pin) => pin.getAttribute("aria-label")?.endsWith(", Explored"));
    expect(explored).toHaveLength(1);
    expect(explored[0]).toHaveAttribute("href", "/topics/why-the-sky-is-blue");
    expect(explored[0]).toHaveAccessibleName("Why the sky is blue and sunsets turn red, Explored");

    await user.click(screen.getByRole("button", { name: "VI" }));
    expect(await screen.findByRole("heading", { name: "Hộ chiếu Khám phá" })).toBeInTheDocument();
    const viMap = screen.getByRole("region", { name: "Bản đồ Tò mò" });
    expect(
      within(viMap)
        .getAllByRole("link")
        .filter((pin) => pin.getAttribute("aria-label")?.endsWith(", Đã khám phá")),
    ).toHaveLength(1);
  });

  it("marks explored topics on Discover cards", async () => {
    const user = userEvent.setup();
    renderApp("/topics/why-the-sky-is-blue");
    await screen.findByRole("region", { name: "Listen" });
    await user.click(screen.getByRole("link", { name: "Discover" }));
    await screen.findByText("Today's Wonder");
    const badges = await screen.findAllByText("Explored");
    expect(badges).toHaveLength(1);
    expect(badges[0]!.closest("a")).toHaveAttribute("href", "/topics/why-the-sky-is-blue");
  });
});
