/**
 * Challenge Description:
 * Given a sorted array of distinct integers and a target value, the task is to return the index if the target is found.
 * If the target is not found, return the index where it would be if it were inserted in order.
 * The solution must have a runtime complexity of O(log n).
 *
 * Examples:
 * Input: nums = [1,3,5,6], target = 5 -> Output: 2
 * Input: nums = [1,3,5,6], target = 2 -> Output: 1
 * Input: nums = [1,3,5,6], target = 7 -> Output: 4
 */
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var searchInsert = function(nums, target) {
    let candidate = 0;
    for (let i=0; i < nums.length; i++)
    {
        if(nums[i] == target)
            return i;
        else 
            if(nums[i] < target)
                candidate = i+1
            else
                return candidate
    }
return candidate
};
console.log(searchInsert([1,3,5,6], 5)); // 2
console.log(searchInsert([1,3,5,6], 2)); // 1
console.log(searchInsert([1,3,5,6], 7)); // 4