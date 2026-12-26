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
  { write: "dông", not: ["giông"], except: ["kỳ giông", "“Giông tố”"] },
  { write: "hố đen", not: ["lỗ đen"], except: ["lỗ đen ở giữa mắt", "lỗ đen ở giữa, tức đồng tử"] },
  { write: "virus", not: ["vi rút", "vi-rút"] },
  // The y of the older school spelling. "Tỉ" above is the other way round.
  { write: "kỹ", not: ["kĩ"] },
  { write: "lý", not: ["lí"], except: ["lí nhí", "lí lắc"] },
  { write: "kỷ", not: ["kỉ"] },
  { write: "kỳ", not: ["kì"], except: ["kì cọ", "kì lưng"] },
  { write: "ký", not: ["kí"], except: ["kí lô"] },
  { write: "mỹ", not: ["mĩ"] },
  { write: "robot", not: ["rô-bốt", "rô bốt"] },
  { write: "hệ Mặt Trời", not: ["hệ mặt trời"] },
  // The names of substances, as in schoolbooks since 2018 and in the wonders.
  { write: "sulfuric acid", not: ["axit sunfuric", "axit sulfuric", "acid sulfuric"] },
  { write: "hydrochloric acid", not: ["axit clohiđric", "axit clohidric", "axit hydrochloric", "acid hydrochloric"] },
  { write: "amino acid", not: ["axit amin", "acid amin"] },
  { write: "carbonic acid", not: ["axit cacbonic", "acid carbonic", "axit carbonic"] },
  { write: "lactic acid", not: ["axit lactic", "acid lactic"] },
  { write: "nitric acid", not: ["axit nitric", "acid nitric"] },
  { write: "acid", not: ["axit", "a-xít"] },
  { write: "carbon dioxide", not: ["cacbon đioxit", "cacbon dioxit", "cacbon điôxit", "carbon đioxit", "carbon dioxit"] },
  { write: "carbon monoxide", not: ["cacbon monoxit", "carbon monoxit"] },
  { write: "carbonate", not: ["cacbonat", "carbonat"] },
  { write: "carbonic", not: ["cacbonic"] },
  { write: "carbon", not: ["cacbon", "các-bon"] },
  { write: "hydrogen sulfide", not: ["hydro sunfua", "hiđro sunfua"] },
  { write: "hydrogen", not: ["hyđrô", "hydro", "hiđro", "hiđrô", "hi-đrô"] },
  // Bleach from the pharmacy, and what rust and apples do.
  { write: "oxygen", not: ["oxy", "ôxy", "ôxi", "ô-xi", "ô-xy"], except: ["oxy già", "ôxy già", "oxy hóa"] },
  { write: "nitrogen oxide", not: ["oxit nitơ", "oxide nitrogen"] },
  { write: "oxide", not: ["oxit", "ôxít"] },
  { write: "nitrogen", not: ["nitơ", "ni-tơ"] },
  { write: "helium", not: ["heli", "hê-li"] },
  { write: "methane", not: ["metan", "mê-tan"] },
  { write: "sodium chloride", not: ["natri clorua"] },
  { write: "London", not: ["Luân Đôn"] },
  { write: "sa thạch", not: ["sa kết", "cát kết"] },
  { write: "calcium", not: ["canxi"] },
  { write: "chlorine", not: ["clo"] },
  { write: "fluorine", not: ["flo"], except: ["Goliath, Flo"] },
  { write: "base", not: ["bazơ"] },
  { write: "sodium", not: ["natri"] },
  { write: "potassium", not: ["kali"] },
  { write: "sulfate", not: ["sunfat"] },
  { write: "nitrate", not: ["nitrat"] },
  { write: "silicon", not: ["silic"] },
  { write: "lithium", not: ["lithi", "liti"] },
  { write: "calcite", not: ["canxit"] },
  { write: "phosphate", not: ["phosphat", "photphat"] },
  { write: "phosphorus", not: ["photpho", "phốt pho", "phốt-pho", "phốtpho"] },
  { write: "germanium", not: ["gecmani"] },
  { write: "transistor", not: ["tranzito"] },
  { write: "DNA", not: ["ADN"] },
  { write: "enzyme", not: ["enzym", "enzim", "en-zim"] },
  { write: "neuron", not: ["nơron", "nơ-ron", "nơ ron"] },
  { write: "radar", not: ["ra-đa", "ra đa"] },
  { write: "ô tô", not: ["ô-tô", "xe hơi"] },
  // Our own Sun. Other suns, gods, stones, false suns and solar panels stay small.
  { write: "Mặt Trời", not: ["mặt trời"], except: ["pin mặt trời", "điện mặt trời", "năng lượng mặt trời", "mặt trời giả", "thần mặt trời", "đĩa mặt trời", "đá mặt trời", "mặt trời khác", "một mặt trời", "hai mặt trời", "những mặt trời", "các mặt trời", "nhiều mặt trời"] },
  { write: "magma", not: ["mắc-ma", "mắc ma", "macma"] },
  { write: "tua bin", not: ["tua-bin", "tuabin", "tuốc bin"] },
  { write: "kính thiên văn", not: ["kính viễn vọng"] },
  { write: "chloride", not: ["clorua"], except: ["clorua vôi"] },
  { write: "neon", not: ["nê-ông", "nê ông", "nêông"] },
  { write: "nitrogen", not: ["nitơ"] },
  { write: "methane", not: ["mêtan", "mê tan"] },
  { write: "nanômét", not: ["nanomet", "nanomét"] },
  { write: "micrômét", not: ["micromet", "micromét"] },
  { write: "micro", not: ["micrô"] },
  { write: "decibel", not: ["đề-xi-ben", "đêxiben", "đê-xi-ben"] },
  { write: "Mê Công", not: ["Mê Kông", "Mê Kong", "Mekong"] },
  { write: "mô men", not: ["mômen", "mô-men"] },
  { write: "khí carbonic", not: ["khí cacbonic", "khí các-bô-níc"] },
  { write: "photon", not: ["phôtôn"] },
  { write: "neutron", not: ["nơtron", "nơtrôn"] },
  { write: "RNA", not: ["ARN"] },
  { write: "sulfur dioxide", not: ["lưu huỳnh đioxit", "lưu huỳnh dioxide", "lưu huỳnh điôxít"] },
  { write: "silicon dioxide", not: ["silicon đioxit", "silic đioxit"] },
  { write: "proton", not: ["prôtôn"] },
  { write: "electron", not: ["êlectron", "êlectrôn"] },
  { write: "hecta", not: ["héc-ta", "héc ta", "ha-ta"] },
  { write: "chuột túi", not: ["kăng-gu-ru", "căng-gu-ru"] },
];

// The reader is "bạn". "Em" may only be a child or somebody's younger brother or
// sister, and then the same text has one of these words.
const FAMILY = ["trẻ", "em bé", "cậu bé", "cô bé", "bé gái", "bé trai", "anh", "chị", "em nhỏ", "em trai", "em gái", "em út", "em họ", "em ruột", "em sinh", "các em", "người em", "con gái", "con trai", "học sinh", "sinh viên"];

const anyOf = (words: readonly string[]) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${words.join("|")})(?![\\p{L}\\p{N}])`, "giu");
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
// After a word or a comma a sentence is still going on.
const startsSentence = (before: string) => !/[\p{L}\p{N},;]\s+$/u.test(before);

export function toOneSpelling(raw: string, onChange: (found: string, write: string) => void = () => {}): string {
  return SPELLINGS.reduce((text, { write, not, except = [] }) => {
    return text.replace(anyOf([...except, ...not]), (found, ...rest) => {
      const at = rest.find((part): part is number => typeof part === "number") ?? 0;
      if (found === write || except.some((phrase) => phrase.toLowerCase() === found.toLowerCase())) return found;
      const atStart = startsSentence(text.slice(0, at));
      if (atStart && found === capital(write)) return found;
      const written = atStart && found.charAt(0) !== found.charAt(0).toLowerCase() ? capital(write) : write;
      onChange(found, write);
      return written;
    });
  }, raw.normalize("NFC"));
}

export function vietnameseIssues(raw: string): string[] {
  const text = raw.normalize("NFC");
  const issues = new Set<string>();
  toOneSpelling(text, (found, write) => issues.add(`write "${write}", not "${found}"`));
  if (anyOf(["em"]).test(text) && !anyOf(FAMILY).test(text)) issues.add('the reader is "bạn", not "em" (if "em" is a child or a sibling here, say so in the same text: "em bé", "các em", "em gái")');
  return [...issues];
}
