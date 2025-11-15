export function processNumbers(array) {
    return array.filter((a) => a % 2 === 1).reduce((a, b) => a * b, 1);
}