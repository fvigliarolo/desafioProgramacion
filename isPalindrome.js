/**
 * This function checks if a given integer is a palindrome.
 * A palindrome is a number that reads the same backward as forward.
 * The challenge is to implement a solution that determines whether
 * the input integer meets this condition without converting it to a string.
 *
 * Examples:
 * Input: x = 121 -> Output: true (121 reads the same backward and forward)
 * Input: x = -121 -> Output: false (reads as 121- backward, not a palindrome)
 * Input: x = 10 -> Output: false (reads as 01 backward, not a palindrome)
 */

/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let sx = `${x}`
    let inverso =""
    let i = (sx.length - 1)
    for(i; i>=0; i--)
    {
        inverso += sx[i]
    }
    if (sx === inverso)
        return true
    else
        return false
};