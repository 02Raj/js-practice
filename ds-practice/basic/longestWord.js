function longestWord(sentence) {
  const cleaned = sentence.replace(/[^a-zA-Z0-9 ]/g, "");
  const words = cleaned.split(" ");
  let longest = "";

  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

module.exports = longestWord;
