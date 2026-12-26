// The same signs in every text and both languages: “ ” around quotes, and a
// space before °C and °F.
export function typeset(text: string): string {
  return text.replace(/(^|[\s([“/])"/gu, "$1“").replaceAll('"', "”").replace(/(\d)°(?=[CF](?!\p{L}))/gu, "$1 °");
}

export function typesetIssues(text: string): string[] {
  return typeset(text) === text ? [] : ["write quotes as “ ” and degrees as 20 °C"];
}
