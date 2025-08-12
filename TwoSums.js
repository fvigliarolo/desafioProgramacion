/**
 * This function solves the "Two Sum" problem.
 * 
 * Problem Description:
 * Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`.
 * 
 * Constraints:
 * - Each input will have exactly one solution.
 * - You may not use the same element twice.
 * - The answer can be returned in any order.
 * 
 * Examples:
 * 1. Input: nums = [2,7,11,15], target = 9
 *    Output: [0,1]
 *    Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
 * 
 * 2. Input: nums = [3,2,4], target = 6
 *    Output: [1,2]
 * 
 * 3. Input: nums = [3,3], target = 6
 *    Output: [0,1]
 */
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    for (let i=0; i <= nums.length; i++)
    {
        let e=i+1
        for (e; e<=nums.length; e++)
        {
            if ((nums[i] + nums[e]) == target)
                return [i,e]
        }
    }
};

console.log(twoSum([2,7,11,15], 9)); // [0,1]
console.log(twoSum([3,2,4], 6)); // [1,2]
console.log(twoSum([3,3], 6)); // [0,1]
console.log(twoSum([1,2,3,4,5], 9)); // [3,4]


