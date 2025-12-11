function maxConsecutiveOnes2(arr){
    let left = 0 
    let right = 0;
    let maxCount = 0;

    while(right < arr.length){
        if(arr[right] == 1){
            right++;
            maxCount = Math.max(maxCount,right - left);
        }else{
            right++;
            left = right;
        }
    }

    return maxCount;
}

module.exports = maxConsecutiveOnes2