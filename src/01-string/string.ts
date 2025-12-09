/**
 * ⏰ TIME LIMIT: 3 Minutes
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
 * ⏰ TIME LIMIT: 5 Minutes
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
