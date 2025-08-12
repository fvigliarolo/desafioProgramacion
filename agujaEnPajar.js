/*
The challenge is to implement a function that takes two strings, `needle` and `haystack`, 
and returns the index of the first occurrence of `needle` in `haystack`. 
If `needle` is not part of `haystack`, the function should return -1.

Examples:
1. Input: haystack = "sadbutsad", needle = "sad"
   Output: 0
   Explanation: "sad" occurs at index 0 and 6. The first occurrence is at index 0, so we return 0.

2. Input: haystack = "leetcode", needle = "leeto"
   Output: -1
   Explanation: "leeto" did not occur in "leetcode", so we return -1.
*/
/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function(haystack, needle) {
    let retorno = -1;
    for(let i=0; i < haystack.length; i++)
    {
        if ((haystack[i] == needle[0]) && ((i + needle.length -1) <= haystack.length))
            if (haystack.substring(i,( i + needle.length)) == needle && retorno == -1)
                retorno = i
    }
    return retorno
};
console.log(strStr("hello","ll"))
console.log(strStr("sadbutsad","sad"))
console.log(strStr("leetcode","leeto"))