import { expect, it } from "vitest";
import { americanIssues, toAmerican } from "./american.ts";

it.each([
  ["A grey tail, two kilometres long.", "A gray tail, two kilometers long."],
  ["Coloured vapour drifts towards the centre.", "Colored vapor drifts toward the center."],
  ["Scientists realised it and reanalysed the odours.", "Scientists realized it and reanalyzed the odors."],
  ["Two tonnes, 13 per cent of the petrol.", "Two metric tons, 13 percent of the gasoline."],
  ["A three-storey house, ten storeys high.", "A three-story house, ten stories high."],
  ["Noise-cancelling, sulphuric, anticlockwise.", "Noise-canceling, sulfuric, counterclockwise."],
])("writes %s the American way", (british, american) => {
  expect(toAmerican(british)).toBe(american);
  expect(americanIssues(british)).not.toEqual([]);
  expect(americanIssues(american)).toEqual([]);
});

it.each(["The brain researcher William Grey Walter", "He named him David Greybeard", "The cities of Thebes and Tyre", "The Royal Armouries in Leeds"])("leaves the name in: %s", (text) => {
  expect(americanIssues(text)).toEqual([]);
});

it.each(["A surprise: the noise rises.", "Four hours, your tour, a source, the hourglass.", "A thermometer and a parameter", "The minimum exercise", "A cancellation and an excellent traveler", "It smelled like burnt powder.", "The ion is precise.", "Two new analyses agree."])("has nothing to say about: %s", (text) => {
  expect(americanIssues(text)).toEqual([]);
});
