function reverseString2(str) {
    let arr = [];

    for (let i = 0; i < str.length; i++) {
        arr[i] = str[i];
    }

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }

    let reversed = "";
    for (let i = 0; i < arr.length; i++) {
        reversed += arr[i];
    }

    return reversed;
}

module.exports = reverseString2;
