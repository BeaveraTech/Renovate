const titles = new Set([
  "mr",
  "mrs",
  "ms",
  "dr",
  "chief",
  "engr",
  "arc",
  "sir",
  "prof",
  "pastor",
  "alhaji",
  "alhaja",
]);

export function getFirstName(fullName: string | null | undefined): string | null {
  const words = fullName?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (!words.length) return null;

  if (titles.has(words[0].replace(/[.,]+$/, "").toLowerCase())) words.shift();

  const firstName = words[0]?.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}'’\-]+$/gu, "");
  if (!firstName || !/[\p{L}\p{N}]/u.test(firstName)) return null;

  const letters = firstName.match(/\p{L}/gu) ?? [];
  const isAllUppercase = letters.every((letter) => letter === letter.toUpperCase());
  const isAllLowercase = letters.every((letter) => letter === letter.toLowerCase());
  if (!isAllUppercase && !isAllLowercase) return firstName;

  return firstName.toLowerCase().replace(/(^|[\s'’\-])\p{L}/gu, (letter) => letter.toUpperCase());
}
