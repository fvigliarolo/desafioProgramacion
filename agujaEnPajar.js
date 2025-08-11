let strStr = function(haystack, needle) {
    let retorno = -1;
    for(let i=0; i < haystack.length; i++)
    {
        if ((haystack[i] == needle[0]) && ((i + needle.length-1) <= haystack.length))
            {
                let aa = haystack.substring(i, i + needle.length)
                if ( aa == needle && retorno == -1)
                    retorno = i
            }
    }
    return retorno
};
console.log(strStr("hello","ll"))
console.log(strStr("sadbutsad","sad"))
console.log(strStr("leetcode","leeto"))