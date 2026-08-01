function findLargest(arr){
    let maxValue = -Infinity;
    for(const number of arr){
        if(maxValue < number){
            maxValue = number;
        }
    }
    return maxValue;
}


function secondLargest(arr){
    let max = findLargest(arr)
    let secondLarge = -Infinity;
    
    for(const num of arr){
        if(num !== max){
            if(secondLarge < num){
                secondLarge = num;
            }
        }
    }
    
    if(secondLarge === -Infinity){
        return -1;
    }
    return secondLarge;

}
console.log(secondLargest([10, 10, 15]));