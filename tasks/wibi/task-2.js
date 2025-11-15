/**
 *
 * @param {number} mulai
 * @param {number} selesai
 * 
 * @description Sebuah fungsi bernama buatRentang yang menerima dua parameter angka, mulai
 *              dan selesai. Fungsi ini harus melakukan output semua angka bulat dari mulai
 *              hingga selesai yang dipisahkan oleh simbol koma.
 * 
 * @returns {string}
 */
export function buatRentang(mulai, selesai) {
  let str = "";

  for (let i = mulai; i <= selesai; i++) {
    i === selesai ? (str += i) : (str += i + ", ");
  }

  return str;
}
