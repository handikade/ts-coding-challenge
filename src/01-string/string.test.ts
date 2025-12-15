import {
  areBracketsBalanced,
  compressRepeatingCharacters,
  countSubstringOccurrences,
  countVowels,
  expandCompressedString,
  firstUniqueCharacter,
  isAnagram,
  isPalindromePermutation,
  isRotation,
  isSubsequence,
  longestCommonPrefix,
  longestPalindromicSubstring,
  longestUniqueSubstringLength,
  minimumWindowSubstring,
  reverseWords,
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

  describe("isAnagram", () => {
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

  describe.skip("reverseWords", () => {
    it("reverses words and trims excess spaces", () => {
      expect(reverseWords("Hello world")).toBe("world Hello");
      expect(reverseWords("  spaced   out  ")).toBe("out spaced");
      expect(reverseWords("One")).toBe("One");
    });

    it("handles punctuation as part of words", () => {
      expect(reverseWords("TypeScript > JavaScript")).toBe(
        "JavaScript > TypeScript"
      );
      expect(reverseWords("Hello, world!")).toBe("world! Hello,");
    });
  });

  describe.skip("firstUniqueCharacter", () => {
    it("returns the first character that is unique ignoring case", () => {
      expect(firstUniqueCharacter("Swiss")).toBe("w");
      expect(firstUniqueCharacter("sTreSS")).toBe("T");
    });

    it("returns null when no unique character exists", () => {
      expect(firstUniqueCharacter("aA BbCc")).toBeNull();
      expect(firstUniqueCharacter("aabb")).toBeNull();
    });

    it("preserves the original casing of the character", () => {
      expect(firstUniqueCharacter("Alphabet")).toBe("l");
      expect(firstUniqueCharacter("XxYyZ")).toBe("Z");
    });
  });

  describe.skip("isRotation", () => {
    it("identifies valid string rotations", () => {
      expect(isRotation("waterbottle", "erbottlewat")).toBe(true);
      expect(isRotation("abcde", "cdeab")).toBe(true);
      expect(isRotation("", "")).toBe(true);
    });

    it("returns false for non-rotations or length mismatches", () => {
      expect(isRotation("hello", "lohelx")).toBe(false);
      expect(isRotation("abc", "acb")).toBe(false);
      expect(isRotation("abc", "ab")).toBe(false);
      expect(isRotation("", "a")).toBe(false);
    });

    it("throws when inputs are not strings", () => {
      expect(() => isRotation(123 as unknown as string, "abc")).toThrow(
        TypeError
      );
      expect(() => isRotation("abc", null as unknown as string)).toThrow(
        TypeError
      );
    });
  });

  describe.skip("longestPalindromicSubstring", () => {
    it("finds the longest palindrome within the string", () => {
      expect(longestPalindromicSubstring("babad")).toBe("bab");
      expect(longestPalindromicSubstring("cbbd")).toBe("bb");
      expect(longestPalindromicSubstring("racecar")).toBe("racecar");
      expect(longestPalindromicSubstring("forgeeksskeegfor")).toBe(
        "geeksskeeg"
      );
    });

    it("prefers the earliest occurrence when multiple palindromes share the same length", () => {
      expect(longestPalindromicSubstring("abacdfgdcaba")).toBe("aba");
    });

    it("handles short or empty inputs", () => {
      expect(longestPalindromicSubstring("a")).toBe("a");
      expect(longestPalindromicSubstring("")).toBe("");
    });

    it("throws when input is not a string", () => {
      expect(() =>
        longestPalindromicSubstring(undefined as unknown as string)
      ).toThrow(TypeError);
      expect(() =>
        longestPalindromicSubstring(42 as unknown as string)
      ).toThrow(TypeError);
    });
  });

  describe.skip("countSubstringOccurrences", () => {
    it("counts overlapping occurrences of a substring", () => {
      expect(countSubstringOccurrences("aaaa", "aa")).toBe(3);
      expect(countSubstringOccurrences("bananana", "ana")).toBe(3);
    });

    it("treats searches as case-sensitive and handles missing matches", () => {
      expect(countSubstringOccurrences("AaA", "a")).toBe(1);
      expect(countSubstringOccurrences("hello", "bye")).toBe(0);
    });

    it("throws for invalid inputs", () => {
      expect(() => countSubstringOccurrences("test", "")).toThrow(RangeError);
      expect(() =>
        countSubstringOccurrences("abc", null as unknown as string)
      ).toThrow(TypeError);
      expect(() =>
        countSubstringOccurrences(123 as unknown as string, "a")
      ).toThrow(TypeError);
    });
  });

  describe.skip("compressRepeatingCharacters", () => {
    it("compresses consecutive repeating characters", () => {
      expect(compressRepeatingCharacters("aaabbc")).toBe("a3b2c");
      expect(compressRepeatingCharacters("hhheeellloooo")).toBe("h3e3l3o4");
    });

    it("leaves single characters without counts", () => {
      expect(compressRepeatingCharacters("abcd")).toBe("abcd");
      expect(compressRepeatingCharacters("AaaA")).toBe("Aa2A");
    });

    it("handles empty or whitespace strings", () => {
      expect(compressRepeatingCharacters("")).toBe("");
      expect(compressRepeatingCharacters("   ")).toBe(" 3");
    });
  });

  describe.skip("longestCommonPrefix", () => {
    it("identifies the shared prefix across all strings", () => {
      expect(longestCommonPrefix(["flower", "flow", "flight"])).toBe("fl");
      expect(longestCommonPrefix(["interview", "internet", "internal"])).toBe(
        "inte"
      );
    });

    it("returns an empty string when no common prefix exists", () => {
      expect(longestCommonPrefix(["dog", "racecar", "car"])).toBe("");
      expect(longestCommonPrefix(["", "prefix"])).toBe("");
      expect(longestCommonPrefix([])).toBe("");
    });

    it("throws when provided a non-string entry or non-array", () => {
      expect(() =>
        longestCommonPrefix(["valid", 123 as unknown as string])
      ).toThrow(TypeError);
      expect(() => longestCommonPrefix(null as unknown as string[])).toThrow(
        TypeError
      );
    });
  });

  describe.skip("isSubsequence", () => {
    it("confirms when candidate appears in order", () => {
      expect(isSubsequence("abcde", "ace")).toBe(true);
      expect(isSubsequence("subsequence", "sbsqnc")).toBe(true);
      expect(isSubsequence("hello", "")).toBe(true);
    });

    it("returns false when ordering breaks or candidate is longer", () => {
      expect(isSubsequence("coding", "cgn")).toBe(false);
      expect(isSubsequence("abc", "acb")).toBe(false);
      expect(isSubsequence("short", "longer")).toBe(false);
    });

    it("throws for invalid input types", () => {
      expect(() => isSubsequence(123 as unknown as string, "abc")).toThrow(
        TypeError
      );
      expect(() => isSubsequence("abc", null as unknown as string)).toThrow(
        TypeError
      );
    });
  });

  describe.skip("areBracketsBalanced", () => {
    it("returns true for balanced bracket sequences", () => {
      expect(areBracketsBalanced("()")).toBe(true);
      expect(areBracketsBalanced("()[]{}")).toBe(true);
      expect(areBracketsBalanced("{{[[(())]]}}")).toBe(true);
    });

    it("handles nested brackets mixed with other characters", () => {
      expect(areBracketsBalanced("abc[123]{()}")).toBe(true);
      expect(
        areBracketsBalanced("function test() { return arr[0] + (a * b); }")
      ).toBe(true);
      expect(areBracketsBalanced("[({})](()[]){}")).toBe(true);
    });

    it("returns false for mismatched or incorrectly ordered brackets", () => {
      expect(areBracketsBalanced("(]")).toBe(false);
      expect(areBracketsBalanced("([)]")).toBe(false);
      expect(areBracketsBalanced("]")).toBe(false);
      expect(areBracketsBalanced("[(])")).toBe(false);
    });

    it("handles edge cases like empty strings and single brackets", () => {
      expect(areBracketsBalanced("")).toBe(true);
      expect(areBracketsBalanced(" ")).toBe(true);
      expect(areBracketsBalanced("(((")).toBe(false);
      expect(areBracketsBalanced("{{}")).toBe(false);
    });

    it("throws when input is not a string", () => {
      expect(() => areBracketsBalanced(null as unknown as string)).toThrow(
        TypeError
      );
      expect(() => areBracketsBalanced(123 as unknown as string)).toThrow(
        TypeError
      );
    });
  });

  describe.skip("expandCompressedString", () => {
    it("expands run-length encoded strings with counts", () => {
      expect(expandCompressedString("a3b2c")).toBe("aaabbc");
      expect(expandCompressedString("h3e3l3o4")).toBe("hhheeellloooo");
      expect(expandCompressedString("13")).toBe("111");
    });

    it("supports multi-digit counts and preserves original characters", () => {
      expect(expandCompressedString("a12B1!")).toBe("aaaaaaaaaaaaB!");
      expect(expandCompressedString("x10Y2z")).toBe("xxxxxxxxxxYYz");
    });

    it("handles whitespace and empty inputs", () => {
      expect(expandCompressedString(" 3a2")).toBe("   aa");
      expect(expandCompressedString("")).toBe("");
    });

    it("throws for malformed encodings or non-string input", () => {
      expect(() => expandCompressedString("a0")).toThrow(RangeError);
      expect(() => expandCompressedString(123 as unknown as string)).toThrow(
        TypeError
      );
    });
  });

  describe.skip("minimumWindowSubstring", () => {
    it("finds the smallest window covering all required characters", () => {
      expect(minimumWindowSubstring("ADOBECODEBANC", "ABC")).toBe("BANC");
      expect(minimumWindowSubstring("aabcbcdbca", "abc")).toBe("abc");
    });

    it("respects repeated requirements and returns earliest minimal window", () => {
      expect(minimumWindowSubstring("AAABBC", "AABC")).toBe("AABBC");
      expect(minimumWindowSubstring("ADOBECODEBA", "AABC")).toBe("ADOBECODEBA");
    });

    it("handles case sensitivity, whitespace, and missing windows", () => {
      expect(minimumWindowSubstring("aBCabc", "abc")).toBe("abc");
      expect(minimumWindowSubstring("look at spaces", " a")).toBe(" a");
      expect(minimumWindowSubstring("short", "longer")).toBe("");
    });

    it("throws for invalid inputs", () => {
      expect(() =>
        minimumWindowSubstring(123 as unknown as string, "abc")
      ).toThrow(TypeError);
      expect(() =>
        minimumWindowSubstring("abc", null as unknown as string)
      ).toThrow(TypeError);
      expect(() => minimumWindowSubstring("abc", "")).toThrow(RangeError);
    });
  });
});
