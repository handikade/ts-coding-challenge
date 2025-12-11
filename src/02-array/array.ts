/**
 * TIME LIMIT: 5 Minutes
 *
 * Breaks an array into an array of arrays of a given size.
 *
 * @example
 * chunkArray([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
 *
 * @param arr - The array to break up
 * @param size - The size of each chunk
 * @returns An array of arrays of size `size`
 */
export function chunkArray(arr: number[], size: number): number[][] {
  const res: number[][] = [];

  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }

  return res;
}

/**
 * TIME LIMIT: 5 Minutes
 *
 * Finds all common elements between two arrays.
 *
 * @example
 * findCommonElements([1, 2, 3, 4, 5], [2, 3, 6, 7]) // [2, 3]
 *
 * @param arr1 - The first array
 * @param arr2 - The second array
 * @returns A new array with all common elements between the two arrays
 */
export function findCommonElements(arr1: number[], arr2: number[]): number[] {
  const set = new Set<number>();
  const result: number[] = [];

  for (const n of arr1) {
    set.add(n);
  }

  for (const n of arr2) {
    if (set.has(n)) result.push(n);
  }

  return result;
}

/**
 * TIME LIMIT: 4 Minutes
 *
 * Removes duplicate values from an array while preserving the original order.
 *
 * @example
 * removeDuplicates([1, 2, 2, 3, 3, 3]) // [1, 2, 3]
 * removeDuplicates([]) // []
 *
 * @param arr - The array to process
 * @returns A new array containing only the first occurrence of each value
 */
export function removeDuplicates(arr: number[]): number[] {
  const seen = new Set<number>();
  const result: number[] = [];

  for (const n of arr) {
    if (!seen.has(n)) {
      result.push(n);
      seen.add(n);
    }
  }

  return result;
}

/**
 * TIME LIMIT: 6 Minutes
 *
 * Rotates an array to the right by `k` positions.
 *
 * @example
 * rotateArray([1, 2, 3, 4, 5], 2) // [4, 5, 1, 2, 3]
 * rotateArray([1, 2, 3], 3) // [1, 2, 3]
 *
 * @param arr - The array to rotate
 * @param k - The number of steps to rotate to the right
 * @returns A new array rotated to the right by `k`
 */
export function rotateArray(arr: number[], k: number): number[] {
  const rotated = arr.splice(arr.length - k);

  return [...rotated, ...arr];
}

/**
 * TIME LIMIT: 7 Minutes
 *
 * Merges two sorted arrays into a single sorted array.
 *
 * @example
 * mergeSortedArrays([1, 3, 5], [2, 4, 6]) // [1, 2, 3, 4, 5, 6]
 * mergeSortedArrays([], [1, 2]) // [1, 2]
 *
 * @param arr1 - The first sorted array (ascending order)
 * @param arr2 - The second sorted array (ascending order)
 * @returns A new sorted array containing all elements from both arrays
 */
export function mergeSortedArrays(arr1: number[], arr2: number[]): number[] {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return [];

  let p1 = 0;
  let p2 = 0;

  const result: number[] = [];

  while (p1 < arr1.length || p2 < arr2.length) {
    const n1 = arr1[p1] === undefined ? Infinity : arr1[p1];
    const n2 = arr2[p2] === undefined ? Infinity : arr2[p2];

    if (n1 < n2) {
      result.push(arr1[p1]);
      p1++;
    } else {
      result.push(arr2[p2]);
      p2++;
    }
  }

  return result;
}

/**
 * TIME LIMIT: 6 Minutes
 *
 * Finds the maximum sum of any contiguous subarray using Kadane's algorithm.
 *
 * @example
 * maxSubarraySum([1, -2, 3, 4, -1]) // 7 (3 + 4)
 * maxSubarraySum([-3, -1, -2]) // -1
 * maxSubarraySum([]) // 0
 *
 * @param arr - The array to search
 * @returns The largest possible sum of a contiguous subarray, or 0 for an empty array
 */
export function maxSubarraySum(arr: number[]): number {
  if (!Array.isArray(arr) || arr.length === 0) return 0;

  let max = arr[0];
  let currentMax = arr[0];

  for (let i = 1; i < arr.length; i++) {
    currentMax = Math.max(currentMax + arr[i], arr[i]);
    max = Math.max(max, currentMax);
  }

  return max;
}

/**
 * TIME LIMIT: 7 Minutes
 *
 * Returns an array where each element is the product of all other elements in the input array.
 *
 * The solution must not use division and should run in O(n) time.
 *
 * @example
 * productExceptSelf([1, 2, 3, 4]) // [24, 12, 8, 6]
 * productExceptSelf([1, 2, 0, 4]) // [0, 0, 8, 0]
 * productExceptSelf([]) // []
 *
 * @param nums - The input array of numbers
 * @returns A new array where each element is the product of all other elements in `nums`
 */
export function productExceptSelf(nums: number[]): number[] {
  if (!Array.isArray(nums)) return [];
  const n = nums.length;
  if (n === 0) return [];

  const result = new Array<number>(n).fill(1);

  // prefix products
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  // suffix products (multiplied into prefix results)
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;

  /**
   * DRY RUN FOR: [1, 2, 3];
   *
   * [1, ]
   */
}

/**
 * TIME LIMIT: 5 Minutes
 *
 * Finds the leftmost pivot index where the sum of elements on the left equals the sum on the right.
 *
 * @example
 * findPivotIndex([1, 7, 3, 6, 5, 6]) // 3
 * findPivotIndex([1, 2, 3]) // -1
 *
 * @param nums - The input array of numbers
 * @returns The leftmost pivot index, or -1 if no such index exists
 */
export function findPivotIndex(nums: number[]): number {
  if (!Array.isArray(nums)) return -1;

  const sum = nums.reduce((acc, curr) => (acc += curr), 0);

  let leftSum = 0;

  for (let i = 0; i < nums.length; i++) {
    const rightSum = sum - leftSum - nums[i];

    if (leftSum === rightSum) return i;

    leftSum += nums[i];
  }

  return -1;
}
