// let removeElement = function(nums, val) {
//     let retorno = [];

//     nums.forEach((number) => {
//         if (number != val)
//             retorno.push(number);
//     })
//     console.log(retorno)
// return retorno.length;
// };

let removeElement = function(nums, val) {
    let reset = true;
    let flag = true;
    while(flag)
    {
        reset = true;
        nums.forEach((number) => {
            if (number == val && reset)
            {
                nums.splice(nums.indexOf(number), 1);
                reset = !reset;
            }
            })
        if (reset)
            flag = false;
    }
    console.log(nums)
    return nums.length;
};

console.log(removeElement([3,2,2,3], 3)); // [2,2] // 2