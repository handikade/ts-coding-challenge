import {
  countVowels,
  isAnagram,
  isPalindromePermutation,
  longestUniqueSubstringLength,
  truncateWithEllipsis,
} from "./string";

describe("string", () => {
  describe.skip("countVowels", () => {
    it("counts vowels regardless of casing", () => {
      expect(countVowels("The quick brown fox")).toBe(5);
      expect(countVowels("HELLO world")).toBe(3);
      expect(countVowels("aeiouAEIOU")).toBe(10);
    });

    it("returns 0 when there are no vowels", () => {
      expect(countVowels("rhythms")).toBe(0);
      expect(countVowels("12345!?")).toBe(0);
      expect(countVowels("")).toBe(0);
    });
  });

  describe.skip("isAnagram", () => {
    it("detects anagrams while ignoring punctuation and casing", () => {
      expect(isAnagram("listen", "silent")).toBe(true);
      expect(isAnagram("Debit Card", "Bad Credit")).toBe(true);
      expect(isAnagram("Hello, World!", "dlroW ,olleH")).toBe(true);
    });

    it("returns false for mismatched characters or empty inputs", () => {
      expect(isAnagram("aabb", "ab")).toBe(false);
      expect(isAnagram("Astronomers", "Moon starer")).toBe(false);
      expect(isAnagram("", "")).toBe(false);
    });
  });

  describe.skip("longestUniqueSubstringLength", () => {
    it("finds longest span of unique characters", () => {
      expect(longestUniqueSubstringLength("abcabcbb")).toBe(3);
      expect(longestUniqueSubstringLength("bbbbb")).toBe(1);
      expect(longestUniqueSubstringLength("pwwkew")).toBe(3);
      expect(longestUniqueSubstringLength("cdbea")).toBe(5);
      expect(longestUniqueSubstringLength("vdf")).toBe(3);
    });

    it("handles edge cases with whitespace and empty strings", () => {
      expect(longestUniqueSubstringLength(" dvdf")).toBe(3);
      expect(longestUniqueSubstringLength(" ")).toBe(1);
      expect(longestUniqueSubstringLength("")).toBe(0);
    });

    it("throws when input is not a string", () => {
      expect(() =>
        longestUniqueSubstringLength(123 as unknown as string)
      ).toThrow(TypeError);
      expect(() =>
        longestUniqueSubstringLength(null as unknown as string)
      ).toThrow(TypeError);
    });
  });

  describe.skip("isPalindromePermutation", () => {
    it("identifies strings that can form palindromes when cleaned", () => {
      expect(isPalindromePermutation("Tact Coa")).toBe(true);
      expect(isPalindromePermutation("carrace")).toBe(true);
      expect(isPalindromePermutation("Never odd, or even")).toBe(true);
    });

    it("returns false when a palindrome permutation is impossible", () => {
      expect(isPalindromePermutation("hello")).toBe(false);
      expect(isPalindromePermutation("abc")).toBe(false);
      expect(isPalindromePermutation("abcabcad")).toBe(false);
    });

    it("treats empty or single-character strings as palindromes", () => {
      expect(isPalindromePermutation("a")).toBe(true);
      expect(isPalindromePermutation("")).toBe(true);
    });
  });

  describe.skip("truncateWithEllipsis", () => {
    it("does not truncate when text is within the limit", () => {
      expect(truncateWithEllipsis("Short", 10)).toBe("Short");
      expect(truncateWithEllipsis("Exact", 5)).toBe("Exact");
    });

    it("adds ellipsis when truncation happens for lengths above three", () => {
      expect(truncateWithEllipsis("Hello, World!", 5)).toBe("He...");
      expect(truncateWithEllipsis("Truncate me now", 8)).toBe("Trunc...");
    });

    it("avoids ellipsis when maxLength is too small", () => {
      expect(truncateWithEllipsis("abcdef", 3)).toBe("abc");
      expect(truncateWithEllipsis("abcdef", 1)).toBe("a");
    });

    it("throws for non-positive maximum lengths", () => {
      expect(() => truncateWithEllipsis("sample", 0)).toThrow(RangeError);
      expect(() => truncateWithEllipsis("sample", -5)).toThrow(RangeError);
    });
  });
});
