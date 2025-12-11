const removeDuplicates1 = require("./remove-duplicates.method1");
const removeDuplicates2 = require("./remove-duplicates.method2");
const removeDuplicates3 = require("./remove-duplicates.method3");

describe("Remove Duplicates - 3 Methods", () => {

    test("Method 1 (Set) should remove duplicates", () => {
        expect(removeDuplicates1([1, 2, 2, 3, 4, 4]))
            .toEqual([1, 2, 3, 4]);
    });

    test("Method 2 (filter + indexOf) should remove duplicates", () => {
        expect(removeDuplicates2([10, 20, 20, 30, 30, 40]))
            .toEqual([10, 20, 30, 40]);
    });

    test("Method 3 (Hash Map) should remove duplicates", () => {
        expect(removeDuplicates3([5, 5, 6, 7, 7, 8]))
            .toEqual([5, 6, 7, 8]);
    });

    test("All methods should return empty array for empty input", () => {
        expect(removeDuplicates1([])).toEqual([]);
        expect(removeDuplicates2([])).toEqual([]);
        expect(removeDuplicates3([])).toEqual([]);
    });

    test("All methods should handle arrays with no duplicates", () => {
        expect(removeDuplicates1([1, 2, 3])).toEqual([1, 2, 3]);
        expect(removeDuplicates2([1, 2, 3])).toEqual([1, 2, 3]);
        expect(removeDuplicates3([1, 2, 3])).toEqual([1, 2, 3]);
    });
});
