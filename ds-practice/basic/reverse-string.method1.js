function reverseString1(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];   // FIXED
    }

    return reversed;
}

module.exports = reverseString1;
