/**
 * The challenge is to write a function that finds the longest common prefix string 
 * among an array of strings. If there is no common prefix, the function should 
 * return an empty string "".
 * 
 * Example 1:
 * Input: strs = ["flower","flow","flight"]
 * Output: "fl"
 * 
 * Example 2:
 * Input: strs = ["dog","racecar","car"]
 * Output: ""
 * Explanation: There is no common prefix among the input strings.
 */
/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {

    if (strs == "")
        return ""
    let prefix = ""
    let stopper = true;


    for (let i=0; i<=strs[0].length; i++)
    {
        strs.forEach((e) => {
            if((e[i] != strs[0][i]) || (!e[i]))
                stopper = false;
        })
        if (!stopper)
            return prefix
        prefix += strs[0][i];
    }
};