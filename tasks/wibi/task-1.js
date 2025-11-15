export function triangle(number) {
  let str = "";

  if (typeof number !== "number" || number <= 0) {
    return "Parameter harus bertipe data nomor dan harus nomor positif";
  }

  for (let i = 1; i <= number; i++) {
    for (let j = 1; j <= i; j++) {
      str += j + " ";
    }

    str += "\n";
  }

  return str;
}
