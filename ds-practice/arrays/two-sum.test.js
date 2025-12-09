const twoSum = require('./two-sum');

test("two-sum basic test", () => {
  expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
});
