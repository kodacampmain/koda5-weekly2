export function proccessNumber(arrNumber) {
  console.log("\n------------ Proccess Number ------------");
  const check = Array.isArray(arrNumber);
  if (check === false) {
    throw new Error("Parameter harus bertipe data array");
  }

  let hasil = 1;

  for (let i = 0; i < arrNumber.length; i++) {
    if (arrNumber[i] % 2 === 0) {
      hasil = hasil * 1;
    } else {
      hasil = hasil * arrNumber[i];
    }
  }
  return hasil;
}
