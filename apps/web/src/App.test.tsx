import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.tsx";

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
    expect(await screen.findByText("How the Great Pyramid was built")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "All" }));
    await user.type(screen.getByPlaceholderText("Search wonders"), "octopus");
    expect(await screen.findByText("Octopus color change and RNA recoding")).toBeInTheDocument();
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
      screen.getByRole("heading", { name: "Nước phở: collagen, gia vị, và hương Maillard" }),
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
});
