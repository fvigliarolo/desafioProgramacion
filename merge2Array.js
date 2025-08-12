/*
Challenge:
You are given two sorted arrays, `list1` and `list2`.

Merge the two arrays into one sorted array. The resulting array should be created by combining the elements of the two input arrays while maintaining the sorted order.

Return the merged sorted array.

Examples:

Input: list1 = [1, 2, 4], list2 = [1, 3, 4]
Output: [1, 1, 2, 3, 4, 4]

Input: list1 = [], list2 = []
Output: []

Input: list1 = [], list2 = [0]
Output: [0]
*/
let mergeTwoLists = function(list1, list2) {
    let result = list1;
    let flag;

    if (list1.length <= 0)
        return list2;
    if (list2.length <= 0)
        return list1;
    for (let i=0; i < list2.length; i ++)
    {
        flag = true;
        result.forEach((number) => {
            if (list2[i] <= number && flag)
            {
                result.splice(result.indexOf(number), 0, list2[i]);
                flag = false;
            }
        })
        if (flag)
        {
            result.forEach((biggerNumber) => {
                if(list2[i] > biggerNumber && flag)
                {
                    result.push(list2[i])
                    flag = false;
                }
            })
        }
    }
    return result;
};

console.log(mergeTwoLists([1, 2, 4], [1, 3, 4])); // [1, 1, 2, 3, 4, 4]
console.log(mergeTwoLists([], [])); // []
console.log(mergeTwoLists([], [0])); // [0]
console.log(mergeTwoLists([0], [])); // [0]
console.log(mergeTwoLists([1, 2, 3], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]
console.log(mergeTwoLists([1, 3, 5], [2, 4, 6])); // [1, 2, 3, 4, 5, 6]
