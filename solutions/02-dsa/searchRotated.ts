export function searchRotated(nums: readonly number[], target: number): number {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const m = nums[mid]!;
    if (m === target) return mid;
    if (nums[lo]! <= m) {
      if (nums[lo]! <= target && target < m) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (m < target && target <= nums[hi]!) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}
