import { Deque } from "../../src/lib/deque";

export function maxSlidingWindow(nums: readonly number[], k: number): number[] {
  const dq = new Deque<number>(); // indices, values decreasing
  const out: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.size && nums[dq.peekBack()!]! <= nums[i]!) dq.popBack();
    dq.pushBack(i);
    if (dq.peekFront()! <= i - k) dq.popFront();
    if (i >= k - 1) out.push(nums[dq.peekFront()!]!);
  }
  return out;
}
