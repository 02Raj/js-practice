// const isPalindrome = require("./isPalindrome.method1");
const isPalindrome = require("./isPalindrome.method2");
describe("Palindrome check", () => {
  test("should detect a normal palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  test("should detect non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });

  test("should handle mixed case", () => {
    expect(isPalindrome("Level")).toBe(true);
  });

  test("should handle spaces and punctuation", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });

  test("should return true for empty string", () => {
    expect(isPalindrome("")).toBe(true);
  });
});
