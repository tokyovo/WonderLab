// The one Vietnamese spelling we use for words that have several. `except` lists
// phrases in which the other spelling is right.
type Spelling = { readonly write: string; readonly not: readonly string[]; readonly except?: readonly string[] };

const SPELLINGS: readonly Spelling[] = [
  { write: "tỉ", not: ["tỷ"] },
  { write: "kilômét", not: ["ki-lô-mét", "ki lô mét"] },
  { write: "xentimét", not: ["xăng-ti-mét", "xăng ti mét", "xen-ti-mét", "centimét"] },
  { write: "milimét", not: ["mi-li-mét", "mi li mét"] },
  { write: "kilôgam", not: ["ki-lô-gam", "ki lô gam"] },
  { write: "miligam", not: ["mi-li-gam", "mi li gam"] },
  // The salamander, a play, and the pupil of the eye.
  { write: "dông", not: ["giông"], except: ["kỳ giông", '"Giông tố"'] },
  { write: "hố đen", not: ["lỗ đen"], except: ["lỗ đen ở giữa mắt", "lỗ đen ở giữa, tức đồng tử"] },
  { write: "virus", not: ["vi rút", "vi-rút"] },
  { write: "robot", not: ["rô-bốt", "rô bốt"] },
  { write: "hệ Mặt Trời", not: ["hệ mặt trời"] },
  { write: "chuột túi", not: ["kăng-gu-ru", "căng-gu-ru"] },
];

// The reader is "bạn". "Em" may only be a child or somebody's younger brother or
// sister, and then the same text has one of these words.
const FAMILY = ["trẻ", "em bé", "cậu bé", "cô bé", "bé gái", "bé trai", "anh", "chị", "em nhỏ", "em trai", "em gái", "em út", "em họ", "em ruột", "em sinh", "các em", "người em", "con gái", "con trai", "học sinh", "sinh viên"];

const anyOf = (words: readonly string[]) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${words.join("|")})(?![\\p{L}\\p{N}])`, "giu");
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
// After a word or a comma a sentence is still going on.
const startsSentence = (before: string) => !/[\p{L}\p{N},;]\s+$/u.test(before);

export function vietnameseIssues(raw: string): string[] {
  const text = raw.normalize("NFC");
  const issues = new Set<string>();
  for (const { write, not, except } of SPELLINGS) {
    // Masked with a letter, so the text around an exception still reads as one sentence.
    const checked = except ? text.replace(new RegExp(except.join("|"), "giu"), "x") : text;
    for (const { 0: found, index } of checked.matchAll(anyOf(not))) {
      if (found === write || (found === capital(write) && startsSentence(checked.slice(0, index)))) continue;
      issues.add(`write "${write}", not "${found}"`);
    }
  }
  if (anyOf(["em"]).test(text) && !anyOf(FAMILY).test(text)) issues.add('the reader is "bạn", not "em" (if "em" is a child or a sibling here, say so in the same text: "em bé", "các em", "em gái")');
  return [...issues];
}
