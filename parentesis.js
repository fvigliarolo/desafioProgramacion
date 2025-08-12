/**
 * The challenge is to determine if a given string `s` containing only the characters 
 * '(', ')', '{', '}', '[' and ']' is valid. A string is considered valid if:
 * 
 * 1. Open brackets are closed by the same type of brackets.
 * 2. Open brackets are closed in the correct order.
 * 3. Every closing bracket has a corresponding open bracket of the same type.
 * 
 * Example 1:
 * Input: s = "()"
 * Output: true
 * 
 * Example 2:
 * Input: s = "()[]{}"
 * Output: true
 * 
 * Example 3:
 * Input: s = "(]"
 * Output: false
 * 
 * Example 4:
 * Input: s = "([])"
 * Output: true
 * 
 * Example 5:
 * Input: s = "([)]"
 * Output: false
 */

/**
 * @param {string} s
 * @return {boolean}
 */
let aux = {
    "(": { complemento: ")", ocurrencias: 0, posicion: 0 },
    "[": { complemento: "]", ocurrencias: 0, posicion: 0},
    "{": { complemento: "}", ocurrencias: 0, posicion: 0}
}
let incompatible = false;
let isValid = function (s) {
        Object.keys(aux).forEach(key => {
        aux[key].ocurrencias = 0;
    })
    if (s.length % 2 != 0)
        return false
    let consulta;
    let inicio = 0;
    let falsy = true;
    for (let e = inicio; e < s.length; e++) {
        if (s[inicio] == ")" || s[inicio] == "]" || s[inicio] == "}")
            return false;
        if (aux["("].ocurrencias < 0 || aux["{"].ocurrencias < 0 || aux["["].ocurrencias < 0)
            return false;

        consulta = recursiva(s.slice(inicio, e + 1))
        if (s[e] == aux[s[inicio]].complemento) {
            if (consulta && e != inicio) {
                inicio = e + 1;
                falsy = false;
            }
            if (!consulta && aux[s[inicio]].ocurrencias == 0)
                return false  // ejemplo [(((]   
            if (!consulta) { // Puede darse que [[] 
                falsy = true;
            }
        }
    }
    if (falsy || (aux["("].ocurrencias != 0 || aux["{"].ocurrencias != 0 || aux["["].ocurrencias != 0) || incompatible)
        return false;
    else
        return true;
};
function recursiva(sub) {
    Object.keys(aux).forEach(key => {
        aux[key].ocurrencias = 0;
    })

    for (let i = 0; i < sub.length; i++) {
        switch (sub[i]) {
            case aux["("].complemento:
                if ((sub.slice(aux['('].posicion, i).length+1) % 2 != 0) // estamos cerrando [(])
                    incompatible = true;
                aux["("].ocurrencias--
                break;
            case aux["["].complemento:
                if ((sub.slice(aux['['].posicion, i).length+1) % 2 != 0) // estamos cerrando [(])
                    incompatible = true;
                aux["["].ocurrencias--
                break;
            case aux["{"].complemento:
                if ((sub.slice(aux['{'].posicion, i).length+1) % 2 != 0) // estamos cerrando [(])
                    incompatible = true;
                aux["{"].ocurrencias--
                break;
            default:
                aux[sub[i]].ocurrencias++
                aux[sub[i]].posicion = [i]
        }

    }

    if (aux["("].ocurrencias != 0 || aux["["].ocurrencias != 0 || aux["{"].ocurrencias != 0)
        return false;

    return true;
}
console.log(isValid("()")); // true
console.log(isValid("()[]{}")); // true
console.log(isValid("(]")); // false
console.log(isValid("([)]")); // false
console.log(isValid("{[]}")); // true
console.log(isValid("((()))")); // true
console.log(isValid("(([]))")); // true