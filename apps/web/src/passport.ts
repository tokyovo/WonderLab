import { parsePassport, type Passport } from "@wonderlab/shared";

const PASSPORT_KEY = "wonderlab.passport";

export function readPassport(): Passport {
  return parsePassport(localStorage.getItem(PASSPORT_KEY));
}

export function writePassport(passport: Passport): void {
  localStorage.setItem(PASSPORT_KEY, JSON.stringify(passport));
}
