/**
 * @param {array} array 
 * 
 * @description Sebuah fungsi bernama processNumbers yang menerima array angka dan mengembalikan hasil
 *              perkalian semua angka ganjil dalam array, atau 1 jika tidak ada angka ganjil.
 * 
 * @returns {number}
 */
export function processNumbers(array) {
    return array.filter((a) => a % 2 === 1).reduce((a, b) => a * b, 1);
}