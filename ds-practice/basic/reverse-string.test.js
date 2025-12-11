const reverse1 = require("./reverse-string.method1");
const reverse2 = require("./reverse-string.method2");
const reverse3 = require("./reverse-string.method3");

describe("Reverse String - 3 Methods", () => {

    test("Method 1 should reverse string", () => {
        expect(reverse1("hello")).toBe("olleh");
    });

    test("Method 2 should reverse string", () => {
        expect(reverse2("world")).toBe("dlrow");
    });

    test("Method 3 should reverse string", () => {
        expect(reverse3("abc")).toBe("cba");
    });

});
