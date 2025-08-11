let removeDuplicates = function(nums) {
    let mem = null;
    let retorno = [];
    nums.forEach((number) => {

        if ((!mem != null) && number != mem)
        {
            retorno.push(number);
        }
        mem = number
    })
    console.log(retorno)
    return retorno.length;
};

console.log(removeDuplicates([1,1,2])); // [1,2] // 2
console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4])); // [0,1,2,3,4] // 5
console.log(removeDuplicates([-1,0,0,0,0,3,3])); // [-1, 0, 3] // 3
console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4])); // [0,1,2,3,4] // 5
console.log(removeDuplicates([1,2,3,4,5])); // [1,2,3,4,5] // 5
console.log(removeDuplicates([1,1,1,1,1])); // [1] // 1
console.log(removeDuplicates([1,2,2,3,4,4,5])); // [1,2,3,4,5] // 5
console.log(removeDuplicates([1,2,3,4,5,5,5])); // [1,2,3,4,5] // 5


