/**
 * The challenge is to convert a given Roman numeral string into an integer.
 * Roman numerals are represented by seven symbols: I, V, X, L, C, D, and M,
 * each with a specific value. The task involves handling both additive and 
 * subtractive cases, where smaller numerals placed before larger ones 
 * indicate subtraction (e.g., IV = 4, IX = 9).
 *
 * The solution must correctly interpret the Roman numeral rules, including:
 * - Additive cases: symbols are summed when written largest to smallest.
 * - Subtractive cases: specific combinations like IV, IX, XL, XC, CD, and CM.
 * The goal is to implement a function that processes the input string and 
 * returns the corresponding integer value.
 */
let romanToInt = function (s) {
    let values = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000
    }
    let valor = 0;

    let asignValue = function (ss) {
        if (!!ss)
            return valor += values[ss]
    }

    for (let i = 0; i < s.length; i++) {
        console.log("valor de i: " + i)
        console.log("s.length: " + s.length)
        let o= i+1;
        switch (s[i]) {
            case "I":
                if (s[o] == "V")
                {
                    valor += 4;
                    i++
                }
                else if (s[o] == "X")
                 {   valor += 9; i++}
                else
                    asignValue(s[i])
                break;
            case "X":
                if (s[o] == "L")
                   { valor += 40; i++}
               else if (s[o] == "C")
                  {  valor += 90; i++}
                else
                    asignValue(s[i]);
                break;
            case "C":
                if (s[o] == "D")
                   { valor += 400; i++}
                else if (s[o] == "M")
                    {valor += 900; i++}
                else
                    asignValue(s[i]);
                break;
            default:
                asignValue(s[i]);
        }
    }
return valor;
};

let s = 'IV';
console.log(romanToInt(s)); // Output: 4
s = 'IX';
console.log(romanToInt(s)); // Output: 9
s = 'LVIII';
console.log(romanToInt(s)); // Output: 58
s = 'MCMXCIV';
console.log(romanToInt(s)); // Output: 1994