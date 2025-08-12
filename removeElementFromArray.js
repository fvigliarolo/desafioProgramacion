/**
 * The challenge is to remove all occurrences of a given value `val` from an integer array `nums` in-place.
 * The function should return the number of elements in `nums` that are not equal to `val`.
 * 
 * Requirements:
 * - Modify the array `nums` such that the first `k` elements contain the elements not equal to `val`.
 * - The order of the elements may be changed, and the remaining elements beyond `k` are not important.
 * - Return `k`, the count of elements not equal to `val`.
 * 
 * Example:
 * Input: nums = [3,2,2,3], val = 3
 * Output: 2, nums = [2,2,_,_]
 * Explanation: The function should return k = 2, with the first two elements of nums being 2.
 * 
 * Input: nums = [0,1,2,2,3,0,4,2], val = 2
 * Output: 5, nums = [0,1,4,0,3,_,_,_]
 * Explanation: The function should return k = 5, with the first five elements of nums containing 0, 0, 1, 3, and 4.
 */
/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
let removeElement = function(nums, val) {
    let reset = true;
    let flag = true;
    while(flag)
    {
        reset = true;
        nums.forEach((number) => {
            if (number == val && reset)
            {
                nums.splice(nums.indexOf(number), 1);
                reset = !reset;
            }
            })
        if (reset)
            flag = false;
    }
    return nums.length;
};