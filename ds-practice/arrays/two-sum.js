function twoSum(nums, target) {
  const map = new Map(); // store value → index

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];

    if (map.has(need)) {
      return [map.get(need), i]; // found pair
    }

    map.set(nums[i], i);
  }

  return []; // if no pair found
}

module.exports = twoSum;
