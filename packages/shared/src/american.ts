// The English texts use American spelling. Each pair is a British spelling, as
// the inside of a pattern, and what we write instead.
const SPELLINGS: readonly (readonly [string, string])[] = [
  ["(\\w*)metre(s?)", "$1meter$2"],
  ["(\\w*)litre(s?)", "$1liter$2"],
  ["centre([sd]?)", "center$1"],
  ["centring", "centering"],
  ["fibre(s?)", "fiber$1"],
  ["theatre(s?)", "theater$1"],
  ["(\\w*)(col|fav|flav|harb|hon|hum|neighb|od|rum|vap|arm|lab|behavi)our(?!g)(\\w*)", "$1$2or$3"],
  ["mould(s|y|ed|ing)?", "mold$1"],
  ["plough(s|ed|ing)?", "plow$1"],
  ["grey(s|er|est|ish)?", "gray$1"],
  ["tyre(s?)", "tire$1"],
  ["(travel|label|model|cancel|signal|tunnel|fuel|spiral)l(ed|ing|ers?)", "$1$2"],
  ["jewellery", "jewelry"],
  ["programme(s?)", "program$1"],
  ["defence(s?)", "defense$1"],
  ["towards", "toward"],
  ["sulph(\\w+)", "sulf$1"],
  ["aluminium", "aluminum"],
  ["aeroplane(s?)", "airplane$1"],
  ["haemo(\\w+)", "hemo$1"],
  ["anticlockwise", "counterclockwise"],
  ["mum(s?)", "mom$1"],
  ["tonne(s?)", "metric ton$1"],
  ["per cent", "percent"],
  ["storey", "story"],
  ["storeys", "stories"],
  ["petrol", "gasoline"],
  // Not "analyses", which is mostly the plural of analysis.
  ["(re)?analyse(d?)", "$1analyze$2"],
  ["(\\w*(?:real|recogn|organ|vapor|vapour|ion|crystall|magnet|special|memor|apolog|pressur|steril|fertil|hypnot|neutral))is(e[sd]?|ing|ations?)", "$1iz$2"],
];

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

// A capital in the middle of a sentence is a name, such as William Grey Walter.
const isName = (word: string, before: string) => /^\p{Lu}/u.test(word) && /[\p{L}\p{N},;]\s+$/u.test(before);

export function toAmerican(text: string, onChange: (british: string, american: string) => void = () => {}): string {
  return SPELLINGS.reduce((current, [british, american]) => {
    const whole = new RegExp(`(?<![\\p{L}\\p{N}])${british}(?![\\p{L}\\p{N}])`, "giu");
    return current.replace(whole, (word, ...rest) => {
      const at = rest.find((part): part is number => typeof part === "number") ?? 0;
      if (isName(word, current.slice(0, at))) return word;
      const written = word.toLowerCase().replace(new RegExp(`^${british}$`, "u"), american);
      const result = /^\p{Lu}/u.test(word) ? capital(written) : written;
      onChange(word, result);
      return result;
    });
  }, text);
}

export function americanIssues(text: string): string[] {
  const issues = new Set<string>();
  toAmerican(text, (british, american) => issues.add(`write "${american}", not "${british}"`));
  return [...issues];
}
