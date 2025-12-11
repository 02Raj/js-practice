function reverseString3(str) {
    if (str.length <= 1) return str;

    return reverseString3(str.substring(1)) + str[0];
}

module.exports = reverseString3;
