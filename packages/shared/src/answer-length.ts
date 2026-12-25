// Children soon learn to pick the longest answer. True when the right one can
// be spotted by its length alone.
export function rightAnswerStandsOut(choices: readonly string[], correct: number): boolean {
  const right = choices[correct]?.length ?? 0;
  const wrong = Math.max(...choices.filter((_, i) => i !== correct).map((choice) => choice.length));
  return right > wrong * 1.25 && right - wrong > 4;
}
