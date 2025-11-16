export function createTriangle(number) {
  console.log("\n---- Create Triangle Based on The Number ----");

  const check = typeof number == "number";
  let result = "";

  if (check === false || (check === true && number < 0)) {
    throw new Error(
      "Parameter harus bertipe data nomor dan harus nomor positif"
    );
  }

  for (let i = 1; i <= number; i++) {
    result += " " + i + "\n";

    if (i >= number) {
      break;
    }

    for (let j = 1; j < i + 1; j++) {
      result += " " + j;
    }
  }

  return result;
}
