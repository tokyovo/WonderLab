import { expect, it } from "vitest";
import { typeset, typesetIssues } from "./typeset.ts";

it.each([
  ['He said, "Stop!" and ("quietly") "go".', "He said, “Stop!” and (“quietly”) “go”."],
  ['"Eureka!"\n\n"Why?"', "“Eureka!”\n\n“Why?”"],
  ["Ở 100°C, không phải 20 °C", "Ở 100 °C, không phải 20 °C"],
])("sets %j", (from, to) => {
  expect(typeset(from)).toBe(to);
  expect(typesetIssues(from)).toHaveLength(1);
  expect(typesetIssues(to)).toEqual([]);
});
