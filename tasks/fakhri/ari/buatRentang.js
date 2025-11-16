export function buatRentang(num1, num2) {
  console.log("\n------------ Create Range ------------");
  let result = "";
  const checkParam1 = typeof num1 == "number";
  const checkParam2 = typeof num2 == "number";

  if (checkParam1 === false || checkParam2 === false) {
    throw new Error("Parameter harus bertipe data nomor");
  }

  for (let i = 0; i < 1; i++) {
    for (let i = num1; i <= num2; i++) {
      if (i === num1) {
        result = result + i;
      } else {
        result = result + ", " + i;
      }
    }
  }
  return result;
}
