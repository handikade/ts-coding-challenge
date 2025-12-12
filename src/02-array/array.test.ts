import {
  chunkArray,
  findCommonElements,
  findPivotIndex,
  maxSubarraySum,
  mergeSortedArrays,
  productExceptSelf,
  removeDuplicates,
  rotateArray,
} from "./array";

describe("Array", () => {
  describe.skip("chunkArray", () => {
    it("should break an array into an array of arrays of a given size", () => {
      expect(chunkArray([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
      expect(chunkArray([1, 2, 3, 4, 5], 3)).toEqual([
        [1, 2, 3],
        [4, 5],
      ]);
      expect(chunkArray([1, 2, 3, 4, 5], 6)).toEqual([[1, 2, 3, 4, 5]]);
    });
  });

  describe.skip("findCommonElements", () => {
    it("should find all common elements between two arrays", () => {
      expect(findCommonElements([1, 2, 3, 4, 5], [2, 3, 6, 7])).toEqual([2, 3]);
      expect(findCommonElements([1, 2, 3], [4, 5, 6])).toEqual([]);
      expect(findCommonElements([1, 2, 3], [1, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  describe.skip("removeDuplicates", () => {
    it("should remove duplicates while keeping original order", () => {
      expect(removeDuplicates([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
      expect(removeDuplicates([5, 5, 5])).toEqual([5]);
      expect(removeDuplicates([])).toEqual([]);
    });
  });

  describe.skip("rotateArray", () => {
    it("should rotate an array to the right by k positions", () => {
      expect(rotateArray([1, 2, 3, 4, 5], 2)).toEqual([4, 5, 1, 2, 3]);
      expect(rotateArray([1, 2, 3], 3)).toEqual([1, 2, 3]);
      expect(rotateArray([1, 2, 3, 4], 1)).toEqual([4, 1, 2, 3]);
    });
  });

  describe.skip("mergeSortedArrays", () => {
    it("should merge two sorted arrays while keeping order and duplicates", () => {
      const left = [1, 2, 5, 9];
      const right = [2, 2, 3, 10];

      expect(mergeSortedArrays([...left], [...right])).toEqual([
        1, 2, 2, 2, 3, 5, 9, 10,
      ]);
      expect(left).toEqual([1, 2, 5, 9]);
      expect(right).toEqual([2, 2, 3, 10]);
    });

    it("should handle empty arrays", () => {
      expect(mergeSortedArrays([], [])).toEqual([]);
      expect(mergeSortedArrays([], [1, 2, 3])).toEqual([1, 2, 3]);
      expect(mergeSortedArrays([-3, -1], [])).toEqual([-3, -1]);
    });

    it("should merge arrays with negative numbers", () => {
      expect(mergeSortedArrays([-5, -2, 0], [-4, -3, 1])).toEqual([
        -5, -4, -3, -2, 0, 1,
      ]);
    });
  });

  describe.skip("maxSubarraySum", () => {
    it("should find the maximum sum of a contiguous subarray", () => {
      expect(maxSubarraySum([1, -2, 3, 4, -1, 2, -5, 3])).toBe(8);
      expect(maxSubarraySum([-10, 2, 3, -2, 5])).toBe(8);
    });

    it("should handle all negative numbers", () => {
      expect(maxSubarraySum([-5, -2, -3])).toBe(-2);
      expect(maxSubarraySum([-1])).toBe(-1);
    });

    it("should handle small or empty arrays", () => {
      expect(maxSubarraySum([])).toBe(0);
      expect(maxSubarraySum([7])).toBe(7);
    });
  });

  describe.skip("productExceptSelf", () => {
    it("should compute the product of all other elements without using division", () => {
      const nums = [1, 2, 3, 4];
      const result = productExceptSelf(nums);

      expect(result).toEqual([24, 12, 8, 6]);
      expect(nums).toEqual([1, 2, 3, 4]);
    });

    it("should handle arrays containing zeros", () => {
      expect(productExceptSelf([1, 2, 0, 4])).toEqual([0, 0, 8, 0]);
      expect(productExceptSelf([0, 0, 2, 3])).toEqual([0, 0, 0, 0]);
    });

    it("should handle negative numbers and edge cases", () => {
      expect(productExceptSelf([-1, 2, -3, 4])).toEqual([-24, 12, -8, 6]);
      expect(productExceptSelf([5])).toEqual([1]);
      expect(productExceptSelf([])).toEqual([]);
    });
  });

  describe.skip("findPivotIndex", () => {
    it("should return the leftmost pivot index when it exists", () => {
      expect(findPivotIndex([1, 7, 3, 6, 5, 6])).toBe(3);
      expect(findPivotIndex([-1, -1, -1, 0, 1, 1])).toBe(0);
      expect(findPivotIndex([0, 0, 0, 0])).toBe(0);
    });

    it("should return -1 when no pivot index exists", () => {
      expect(findPivotIndex([1, 2, 3])).toBe(-1);
      expect(findPivotIndex([2, 1, -1, 2])).toBe(-1);
    });

    it("should handle small arrays", () => {
      expect(findPivotIndex([5])).toBe(0);
      expect(findPivotIndex([])).toBe(-1);
    });
  });
});
