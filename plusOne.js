/**
 * Challenge:
 * You are given a large integer represented as an integer array `digits`, 
 * where each `digits[i]` is the i-th digit of the integer. The digits are 
 * ordered from most significant to least significant in left-to-right order. 
 * The large integer does not contain any leading 0's.
 * 
 * The task is to increment the large integer by one and return the resulting 
 * array of digits.
 * 
 * Examples:
 * Input: digits = [1,2,3]
 * Output: [1,2,4]
 * Explanation: The array represents the integer 123. Incrementing by one gives 
 * 123 + 1 = 124. Thus, the result should be [1,2,4].
 * 
 * Input: digits = [9]
 * Output: [1,0]
 * Explanation: The array represents the integer 9. Incrementing by one gives 
 * 9 + 1 = 10. Thus, the result should be [1,0].
 */

/**
 * @param {number[]} digits
 * @return {number[]}
 */

var plusOne = function(digits) {
    if (digits.length == 1)
        if (digits[0] == 9)
            return [1,0]
        else
            return [digits[0] + 1]
    else
    {
        let str = '';
        for (let e=0; e < digits.length; e++)
        {
            str += digits[e]
        }
        return sToA(str);
    }
};

function sToA(s)
{
let flag = true;
let retorno = [];
for (let i=s.length - 1; i >= 0; i--)
{
    if(flag)
    {    
        if (s[i] == 9)
        {   
            retorno.unshift(0)
            flag = true;
            if (i == 0)
                retorno.unshift(1);
        }else
        {   
            retorno.unshift(parseInt(s[i]) + 1)
            flag = false;
        }
    }
    else
    {
        retorno.unshift(parseInt(s[i]))
    }
        
}
return retorno;
}
console.log(plusOne([1,2,3])) // [1,2,4]
console.log(plusOne([4,3,2,1])) // [4,3,2,2]
console.log(plusOne([0])) // [1]
console.log(plusOne([9])) // [1,0]
console.log(plusOne([9,9])) // [1,0,0]
console.log(plusOne([1,9])) // [2,0]
console.log(plusOne([8,9])) // [9,0]
console.log(plusOne([9,8,9])) // [9,9,0]
console.log(plusOne([9,9,9])) // [1,0,0,0]