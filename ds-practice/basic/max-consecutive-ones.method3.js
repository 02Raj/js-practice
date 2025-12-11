function maxConsecutiveOnes3(arr) {
    let maxCount = 0;
    let current = 0;

    arr.reduce((_, value) => {
        if (value === 1) {
            current++;
            maxCount = Math.max(maxCount, current);
        } else {
            current = 0;
        }
    }, 0);

    return maxCount;
}

module.exports = maxConsecutiveOnes3