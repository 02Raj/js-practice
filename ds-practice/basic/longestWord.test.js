const longestWord = require('./longestWord');

describe("Longest Word Function", () => {

  test("should return the longest word from a normal sentence", () => {
    expect(longestWord("I love JavaScript programming")).toBe("programming");
  });

  test("should return the only word if sentence has one word", () => {
    expect(longestWord("Hello")).toBe("Hello");
  });

  test("should handle punctuation correctly", () => {
    expect(longestWord("Coding in JavaScript, everyday!!!")).toBe("JavaScript");
  });

  test("should return empty string for empty input", () => {
    expect(longestWord("")).toBe("");
  });

  test("should return first longest word if two words have same length", () => {
    expect(longestWord("cat bat apple")).toBe("apple");
  });

});
