/**
 * @param {number} number 
 * 
 * @description Sebuah fungsi bernama triangle yang menerima satu parameter bertipe data nomor
 *              dan harus nomor positif. Fungsi ini harus menampilkan banyak karakter dengan nilai
 *              yang dimasukkan ke dalam parameter.
 * 
 * @returns {string}
 */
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
