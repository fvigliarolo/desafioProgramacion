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