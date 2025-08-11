var searchInsert = function(nums, target) {
    let candidate = 0;
    for (let i=0; i < nums.length; i++)
    {
        if(nums[i] == target)
            return i;
        else 
            if(nums[i] < target)
                candidate = i+1
            else
                return candidate
    }
return candidate
};