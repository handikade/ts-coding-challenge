/**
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
  if (typeof str1 !== "string" || typeof str2 !== "string") {
    throw new TypeError("Args should be a string");
  }

  if (str1.length === 0 || str2.length === 0) {
    return false;
  }

  if (str1.length !== str2.length) {
    return false;
  }

  const normalized = (s: string) => {
    return s.toLowerCase().replace(/[^a-zA-Z]/g, "");
  };

  const a = normalized(str1);
  const b = normalized(str2);

  const counterMap = new Map<string, number>();

  for (const c of a) {
    counterMap.set(c, (counterMap.get(c) ?? 0) + 1);
  }

  for (const c of b) {
    // if (!set.has(c)) return false;
  }

  return true;
}

/**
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

/**
 * Reverses the order of words in a sentence while normalizing whitespace.
 *
 * Leading, trailing, and repeated spaces should be collapsed so the
 * resulting string has single spaces between words and no surrounding spaces.
 *
 * @example
 * reverseWords("Hello world") // Output: "world Hello"
 * reverseWords("  spaced   out  ") // Output: "out spaced"
 * reverseWords("One") // Output: "One"
 *
 * @param input - The sentence to reverse
 * @returns The sentence with word order reversed and spaces normalized
 */
export function reverseWords(input: string): string {
  if (typeof input !== "string") {
    throw new TypeError("input must be a string");
  }

  return input
    .trim()
    .split(" ")
    .filter((w) => !!w && w != " ")
    .reverse()
    .join(" ");
}

/**
 * Finds the first non-repeating character in a string.
 *
 * Comparisons should be case-insensitive, but the returned character
 * should preserve the original casing from the input string.
 *
 * @example
 * firstUniqueCharacter("Swiss") // Output: "w"
 * firstUniqueCharacter("aA BbCc") // Output: null
 * firstUniqueCharacter("Alphabet") // Output: "l"
 *
 * @param input - The string to search
 * @returns The first unique character or null if none exists
 */
export function firstUniqueCharacter(input: string): string | null {
  if (typeof input !== "string") {
    throw new TypeError("input must be a string");
  }

  const normalized = input.replace(/[^a-zA-Z0-9]/g, "");

  const counterMap = new Map<string, number>();

  for (const c of normalized) {
    const normalizedChar = c.toLowerCase();
    if (counterMap.has(normalizedChar)) {
      // match
      const curr = counterMap.get(normalizedChar) ?? 0;
      const updated = curr + 1;

      counterMap.set(normalizedChar, updated);
    } else {
      // not match
      counterMap.set(normalizedChar, 1);
    }
  }

  for (let i = 0; i < normalized.length; i++) {
    if (counterMap.get(normalized.charAt(i).toLowerCase()) === 1) {
      return normalized.charAt(i);
    }
  }

  return null;
}

/**
 * Compresses consecutive repeating characters using counts.
 *
 * Sequences of the same character should be replaced by the character
 * followed by the number of repetitions. Single characters remain unchanged.
 *
 * @example
 * compressRepeatingCharacters("aaabbc") // Output: "a3b2c"
 * compressRepeatingCharacters("abcd") // Output: "abcd"
 * compressRepeatingCharacters("") // Output: ""
 *
 * @param input - The string to compress
 * @returns The run-length encoded string
 */
export function compressRepeatingCharacters(input: string): string {
  if (typeof input !== "string") {
    throw new TypeError("input should be a string");
  }

  let results: string[] = [];
  let count = 1;

  for (let i = 0; i < input.length; i++) {
    if (input.charAt(i) === input.charAt(i + 1)) {
      count++;
    } else {
      results.push(input.charAt(i) + (count === 1 ? "" : count));
      count = 1;
    }
  }

  return results.join("");
}

/**
 * Determines whether one string is a rotation of another.
 *
 * Strings must be the same length and contain the same characters,
 * but in a shifted (cyclic) order.
 *
 * @example
 * isRotation("waterbottle", "erbottlewat") // Output: true
 * isRotation("hello", "llohe") // Output: true
 * isRotation("hello", "lohelx") // Output: false
 * isRotation("", "") // Output: true
 *
 * @param original - The original string
 * @param candidate - The potential rotation of the original
 * @returns True if candidate is a rotation of original
 * @throws {TypeError} When either argument is not a string
 */
export function isRotation(original: string, candidate: string): boolean {
  if (typeof original !== "string" || typeof candidate !== "string") {
    throw new TypeError("");
  }

  if (original.length !== candidate.length) return false;
  if (original === candidate) return true;

  let rotated = candidate;

  for (let i = 0; i < candidate.length; i++) {
    const first = rotated.slice(0, 1);
    const rest = rotated.substring(1);
    rotated = rest + first;

    if (original === rotated) return true;
  }

  return false;
}

/**
 * Finds the longest palindromic substring within a string.
 *
 * A palindrome reads the same forwards and backwards. If multiple
 * substrings share the maximum length, return the one that appears first.
 *
 * @example
 * longestPalindromicSubstring("babad") // Output: "bab"
 * longestPalindromicSubstring("cbbd") // Output: "bb"
 * longestPalindromicSubstring("abcd") // Output: "a"
 *
 * @param input - The string to search
 * @returns The longest palindromic substring (or an empty string if input is empty)
 * @throws {TypeError} When input is not a string
 */
export function longestPalindromicSubstring(input: string): string {
  if (typeof input !== "string") {
    throw new TypeError("input should be a string");
  }

  const n = input.length;

  let bestStart = 0;
  let bestEnd = 1;
  let bestLength = 1;

  const expand = (l: number, r: number): [number, number] => {
    while (l > 0 && r < n - 1 && input.charAt(l) === input.charAt(r)) {
      l--;
      r++;
    }
    return [l, r];
  };

  const calculateBest = ([l, r]: [number, number]): void => {
    const currentLength = r - l + 1;

    if (currentLength > bestLength) {
      bestStart = l;
      bestEnd = r;
    } else if (currentLength === bestLength) {
      bestStart = Math.min(bestStart, l);
      bestEnd = bestStart + bestLength + 1;
    }
  };

  for (let i = 0; i < input.length; i++) {
    calculateBest(expand(i, i));
  }

  return input.slice(bestStart, bestEnd);
}

/**
 * Counts how many times a substring appears in a string, including overlaps.
 *
 * Searches should be case-sensitive and treat the substring literally
 * (no regex patterns). An empty substring should throw a RangeError.
 *
 * @example
 * countSubstringOccurrences("aaaa", "aa") // Output: 3
 * countSubstringOccurrences("hello hello", "lo") // Output: 2
 * countSubstringOccurrences("abc", "d") // Output: 0
 *
 * @param input - The string to search within
 * @param sub - The substring to find
 * @returns The number of (possibly overlapping) occurrences of sub
 * @throws {RangeError} When sub is an empty string
 * @throws {TypeError} When either argument is not a string
 */
export function countSubstringOccurrences(input: string, sub: string): number {
  if (typeof input !== "string" || typeof sub !== "string") {
    throw TypeError("args should be string");
  }

  const windowSize = sub.length;
  if (windowSize === 0) {
    throw RangeError("sub cant be empty");
  }

  let count = 0;

  for (let i = 0; i <= input.length - windowSize; i++) {
    if (input.substring(i, i + windowSize) === sub) {
      count++;
    }
  }

  return count;
}

/**
 * Determines the longest common prefix shared by all strings in the array.
 *
 * Comparison is case-sensitive. If the array is empty or no common prefix exists,
 * an empty string is returned.
 *
 * @example
 * longestCommonPrefix(["flower", "flow", "flight"]) // Output: "fl"
 * longestCommonPrefix(["dog", "racecar", "car"]) // Output: ""
 * longestCommonPrefix([]) // Output: ""
 *
 * @param words - The collection of strings to inspect
 * @returns The longest starting substring present in every string
 * @throws {TypeError} When words is not an array of strings
 */
export function longestCommonPrefix(words: string[]): string {
  if (!Array.isArray(words) || words.some((w) => typeof w !== "string")) {
    throw TypeError("args should be array of string");
  }

  let common = "";

  // helper to find a common prefix between 2 strings
  const findCommon = (s1: string, s2: string): string => {
    let innerCommon = "";
    for (let i = 0; i < s1.length; i++) {
      if (s1.substring(0, i) === s2.substring(0, i)) {
        // return s1.substring(0, i);
        innerCommon = s1.substring(0, i);
      } else {
        return innerCommon;
      }
    }

    return innerCommon;
  };

  for (let i = 0; i < words.length - 1; i++) {
    const currentCommon = findCommon(words[i], words[i + 1]);
    console.log({
      "words[i]": words[i],
      "words[i + 1]": words[i + 1],
      currentCommon,
    });
    if (currentCommon === "") {
      return "";
    } else {
      common = currentCommon;
    }
  }

  return common;
}

/**
 * Checks whether `candidate` is a subsequence of `source`.
 *
 * Characters in `candidate` must appear in `source` in the same order,
 * but not necessarily contiguously. Comparison is case-sensitive.
 *
 * @example
 * isSubsequence("abcde", "ace") // Output: true
 * isSubsequence("coding", "cgn") // Output: false
 * isSubsequence("hello", "") // Output: true
 *
 * @param source - The string to search within
 * @param candidate - The potential subsequence
 * @returns True if candidate appears in order within source
 * @throws {TypeError} When either argument is not a string
 */
export function isSubsequence(source: string, candidate: string): boolean {
  if (typeof source !== "string" || typeof candidate !== "string") {
    throw TypeError("args should be a string");
  }

  if (candidate.length === 0) return true;
  if (candidate.length > source.length) return false;

  let i = 0; // pointer for `source`
  let j = 0; // pointer for `candidate`

  while (i < source.length) {
    if (source.charAt(i) === candidate.charAt(j)) {
      j++;
    }
    i++;
  }

  const candidateHasRemaining = j < candidate.length;

  return !candidateHasRemaining;
}

/**
 * Determines whether a string contains balanced brackets.
 *
 * Only the characters () {} [] are considered brackets; all other characters
 * should be ignored when evaluating balance. An empty string counts as balanced.
 *
 * @example
 * areBracketsBalanced("()[]{}") // true
 * areBracketsBalanced("([{}])") // true
 * areBracketsBalanced("(]") // false
 * areBracketsBalanced("abc[123]{()}") // true
 * areBracketsBalanced(" ") // true
 * areBracketsBalanced("") // true
 * areBracketsBalanced("abcd") // true
 *
 * @param input - The string whose brackets should be validated
 * @returns True if every opening bracket is closed in the correct order
 * @throws {TypeError} When input is not a string
 */
export function areBracketsBalanced(input: string): boolean {
  if (typeof input !== "string") {
    throw TypeError("input should be a string");
  }

  const stacks: string[] = [];

  const isOpening = (s: string): boolean => {
    return s === "(" || s === "[" || s === "{";
  };
  const isClosing = (s: string): boolean => {
    return s === ")" || s === "]" || s === "}";
  };
  const isMatch = (opening: string, closing: string): boolean => {
    if (opening === "(") {
      return closing === ")";
    }

    if (opening === "[") {
      return closing === "]";
    }

    if (opening === "{") {
      return closing === "}";
    }

    return false;
  };

  let i = 0;

  while (i < input.length) {
    const c = input.charAt(i);
    if (isOpening(c)) {
      stacks.push(c);
    } else if (isClosing(c)) {
      const opening = stacks.pop() ?? "";
      if (!isMatch(opening, c)) {
        return false;
      }
    }

    i++;
  }

  return stacks.length === 0;
}

/**
 * Expands a run-length encoded string back to its original form.
 *
 * Each encoded segment consists of a character followed by an optional
 * positive integer count. If the count is omitted, the character occurs once.
 * Counts may include multiple digits. A leading count without a character or
 * non-positive counts should be considered invalid.
 *
 * @example
 * expandCompressedString("a3b2c") // Output: "aaabbc"
 * expandCompressedString("h3e3l3o4") // Output: "hhheeellloooo"
 * expandCompressedString("13") // Output: "111"
 *
 * @param input - The run-length encoded string to expand
 * @returns The decoded string
 * @throws {TypeError} When input is not a string
 * @throws {RangeError} When the encoding is malformed or counts are not positive
 */
export function expandCompressedString(input: string): string {
  if (typeof input !== "string") {
    throw TypeError("input should be a string");
  }

  let i = 0;
  const result: string[] = [];

  // a3b2c

  const isDigit = (s: string) => "0" <= s && s <= "9";

  while (i < input.length) {
    const char = input.charAt(i);
    let digits: string[] = [];
    let j = i + 1;

    // get the longest digit run
    while (j < input.length && isDigit(input.charAt(j))) {
      digits.push(input.charAt(j));
      j++;
    }

    const countStr = digits.join("");
    const count = countStr === "" ? 1 : Number(countStr);

    if (!Number.isFinite(count) || !Number.isInteger(count) || count < 1) {
      throw new RangeError(
        "malformed encoding: counts must be positive integers"
      );
    }

    result.push(char.repeat(count));

    i = j;
  }

  return result.join("");
}

/**
 * Finds the shortest substring of `input` that contains all characters from `pattern`.
 *
 * Character requirements are case-sensitive and respect frequency in `pattern`
 * (e.g., a pattern of "AABC" requires two "A" characters in the window).
 * If multiple windows share the minimal length, prefer the earliest starting index.
 * Return an empty string when no valid window exists.
 *
 * @example
 * minimumWindowSubstring("ADOBECODEBANC", "ABC") // "BANC"
 * minimumWindowSubstring("aabcbcdbca", "abc") // "abc"
 * minimumWindowSubstring("hello", "world") // ""
 *
 * @param input - The string to search within
 * @param pattern - The set of required characters to cover
 * @returns The shortest window containing all required characters, or an empty string if none is found
 * @throws {TypeError} When input or pattern is not a string
 * @throws {RangeError} When pattern is an empty string
 */
export function minimumWindowSubstring(input: string, pattern: string): string {
  if (typeof input !== "string" || typeof pattern !== "string") {
    throw TypeError("Args should be a string");
  }

  if (pattern === "") {
    throw RangeError("pattern should not be empty");
  }

  return "";
}
