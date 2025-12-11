const m1 = require("./max-consecutive-ones.method1");
const m2 = require("./max-consecutive-ones.method2");
const m3 = require("./max-consecutive-ones.method3");

describe("Max Consecutive Ones - 3 Methods", () => {

    test("Should return correct max streak", () => {
        expect(m1([1,1,0,1,1,1])).toBe(3);
        expect(m2([1,1,0,1,1,1])).toBe(3);
        expect(m3([1,1,0,1,1,1])).toBe(3);
    });

    test("Should handle no consecutive ones", () => {
        expect(m1([1,0,1,0])).toBe(1);
        expect(m2([1,0,1,0])).toBe(1);
        expect(m3([1,0,1,0])).toBe(1);
    });

    test("Should handle all zeros", () => {
        expect(m1([0,0,0])).toBe(0);
        expect(m2([0,0,0])).toBe(0);
        expect(m3([0,0,0])).toBe(0);
    });

});
