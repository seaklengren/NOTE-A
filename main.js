function truncateString(text, number) {
    if (text.length > number) {
        return text.substring(0, number) + "...";
    } else if (text.length <= number) {
        return text;
    }
}

let stringTest = truncateString("A-tisket a-tasket A green and yellow basket", "A-tisket a-tasket A green and yellow basket".length);
console.log(stringTest);
