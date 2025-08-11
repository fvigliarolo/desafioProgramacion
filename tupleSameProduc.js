// Given an array nums of distinct positive integers, return the number of tuples (a, b, c, d) such that a * b = c * d where a, b, c, and d are elements of nums, and a != b != c != d.

// Example 1:

// Input: nums = [2,3,4,6]
// Output: 8
// Explanation: There are 8 valid tuples:
// (2,6,3,4) , (2,6,4,3) , (6,2,3,4) , (6,2,4,3)
// (3,4,2,6) , (4,3,2,6) , (3,4,6,2) , (4,3,6,2)

/**
 * @param {number[]} nums
 * @return {number}
 */
function factorialRecursivo(n) {
    if (n === 0 || n === 1) {
      return 1;
    }
    return n * factorialRecursivo(n - 1);
  }
  function verifyArray(arr) {
    if ((arr[0] * arr[1]) == (arr[2] * arr[3])) 
        return true
    else 
        return false;
  }
  function alternarMedio(arr) {
    let tmp = arr[1];
    arr[1] = arr[2];
    arr[2] = tmp;
    return arr;
  }
  function alternarUltimo(arr, posicion) {
    arr.splice(posicion, 0, arr[arr.length - 1]);
    arr.pop();
  }
  var tupleSameProduct = function (nums) {
    let iterador = factorialRecursivo(nums.length);
    let array_correctas = [];
    let arr = nums; //suponiendo que nums es de 4
  
    // for (let i = 0; i <= iterador; i++) {
    for (let u = 0; u < 4; u++ ) {// porque el array es de 4
      for (let e = 0; e < 3; e++) { // porque itero las posiciones b,c,d
        for (let o = 0; o <= 1; o++) {
        //   console.log(arr)
          if (verifyArray(arr))
            {
                array_correctas.push([...arr]);
            }
          alternarMedio(arr);
        }
        alternarUltimo(arr, 1);
      }
      alternarUltimo(arr, 0);
    }
    // }
    console.log(array_correctas)
    console.log("Cantidad de arrays correctos: ", array_correctas.length);
    return array_correctas.length;
  };
  tupleSameProduct([2, 3, 4, 6]);
  