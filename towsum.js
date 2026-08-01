nums = [2, 5, 4, 200]
target = 7



function twoSum(nums, target){
    let sumIndex = []
    for(let i = 0; i < nums.length; i++){  //
        for(let j = i+1; j<nums.length; j++){
            if((nums[i] + nums[j]) === target){
                return [i, j]
            }
        }
    }
    return -1
}



console.log(twoSum(nums, target))