export function processNumbers(numbers) {
  if (!Array.isArray(numbers)) {
    throw new Error("Parameter harus berupa array");
  }

  if (!numbers.every((num) => typeof num === "number")) {
    throw new Error("Semua elemen array harus berupa angka");
  }

  let result = 1;
  let foundOdd = false;

  for (const num of numbers) {
    if (num % 2 !== 0) {
      result *= num;
      foundOdd = true;
    }
  }

  return foundOdd ? result : 1;
}