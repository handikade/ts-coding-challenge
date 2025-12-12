/**
 * TIME LIMIT: 3 Minutes
 *
 * Counts the number of vowels in a given string.
 *
 * @example
 * countVowels("The quick brown fox") // Output: 3
 * countVowels("Hello World") // Output: 2
 * countVowels("") // Output: 0
 *
 * @param input - The string to count the vowels of
 * @returns The number of vowels in the string
 */
export function countVowels(input: string): number {
  let count = 0;

  for (const c of input.toLowerCase()) {
    if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u") {
      count++;
    }
  }

  return count;
}

/**
 * TIME LIMIT: 5 Minutes
 *
 * Checks if two strings are anagrams of each other.
 *
 * An anagram is a word or phrase formed by rearranging the letters
 * of a different word or phrase, typically using all the original letters exactly once.
 *
 * @example
 * isAnagram("listen", "silent") // true
 * isAnagram("Hello, World!", "dlroW ,olleH") // true
 * isAnagram("TypeScript", "JavaScript") // false
 *
 * ⚠️ case insensitive
 * ⚠️ ignore special character
 *
 * @param str1 - The first string to compare
 * @param str2 - The second string to compare
 * @returns A boolean indicating whether the two strings are anagrams
 */

export function isAnagram(str1: string, str2: string): boolean {
  if (typeof str1 !== "string" || !str1 || typeof str2 !== "string" || !str2) {
    return false;
  }

  const set = new Set<string>();

  for (const c of str1) {
    set.add(c);
  }

  for (const c of str2) {
    if (!set.has(c)) return false;
  }

  return true;
}

/**
 * TIME LIMIT: 6 Minutes
 *
 * Finds the length of the longest substring without repeating characters.
 *
 * @example
 * longestUniqueSubstringLength("abcabcbb") // Output: 3 ("abc")
 * longestUniqueSubstringLength("bbbbb") // Output: 1 ("b")
 * longestUniqueSubstringLength("") // Output: 0
 *
 * @param input - The string to search
 * @returns The length of the longest substring with all unique characters
 */
export function longestUniqueSubstringLength(input: string): number {
  if (typeof input !== "string") {
    throw new TypeError("input must be a string");
  }

  const set = new Set<string>();

  let currentCount = 0;
  let maxCount = 0;

  for (let i = 0; i < input.length; i++) {
    if (set.has(input.charAt(i))) {
      currentCount = 1;
      set.clear();
    } else {
      currentCount++;
    }
    set.add(input.charAt(i));

    maxCount = Math.max(currentCount, maxCount);
  }

  return maxCount;
}

/**
 * TIME LIMIT: 4 Minutes
 *
 * Determines whether any permutation of the string can form a palindrome.
 *
 * Ignore casing, whitespace, and punctuation when checking permutations.
 *
 * @example
 * isPalindromePermutation("Tact Coa") // Output: true ("taco cat")
 * isPalindromePermutation("carrace") // Output: true ("racecar")
 * isPalindromePermutation("hello") // Output: false
 *
 * @param input - The string to analyze
 * @returns True if the characters can be rearranged into a palindrome
 */
export function isPalindromePermutation(input: string): boolean {
  if (typeof input !== "string") {
    throw new TypeError("input must be a string");
  }

  if (!input || input.length === 1) return true;

  const sanitized = input
    .trim()
    .toLowerCase()
    .split(" ")
    .join("")
    .replace(/[^a-zA-Z0-9]/g, "");

  const map = new Map<string, number>();

  for (let i = 0; i < sanitized.length; i++) {
    const c = sanitized.charAt(i);
    if (map.has(c)) {
      map.set(c, (map.get(c) ?? 0) + 1);
    } else {
      map.set(c, 1);
    }
  }

  const entries = Array.from(map.entries()).map(([char, occurences]) => ({
    char,
    occurences,
  }));
  const numberOfOddChar = entries.filter((e) => e.occurences % 2 !== 0)?.length;
  // console.log({ input, sanitized, entries, numberOfOddChar });

  return numberOfOddChar <= 1;
}

/**
 * TIME LIMIT: 5 Minutes
 *
 * Truncates a string to the desired maximum length, appending "..." when truncation occurs.
 *
 * If maxLength is less than or equal to 3, the function should return a string cut
 * to maxLength without appending ellipsis.
 * If maxLength is zero or negative, a RangeError should be thrown.
 *
 * @example
 * truncateWithEllipsis("Hello, World!", 5) // Output: "He..."
 * truncateWithEllipsis("Hello", 10) // Output: "Hello"
 * truncateWithEllipsis("abcdef", 3) // Output: "abc"
 *
 * @param input - The string to truncate
 * @param maxLength - The maximum allowed length of the result
 * @returns The truncated string, possibly with ellipsis appended
 */
export function truncateWithEllipsis(input: string, maxLength: number): string {
  if (typeof input !== "string") {
    throw new TypeError("input must be a string");
  }
  if (!Number.isInteger(maxLength) || !Number.isFinite(maxLength)) {
    throw new TypeError("maxLength must be an integer and finite");
  }
  if (maxLength <= 0) {
    throw new RangeError("maxLength must be > 0");
  }

  if (input.length <= maxLength) return input;

  if (maxLength <= 3) return input.substring(0, maxLength);

  return input.substring(0, maxLength - 3) + "...";
}
