export const processNumber = (arr) => {
  // validasi array
  if (!Array.isArray(arr)) {
    throw new Error("Input harus berupa array");
  }

  // validasi setiap item harus number
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number") {
      throw new Error("Semua elemen array harus angka");
    }
  }

  let hasil = 1;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      hasil *= arr[i];
    }
  }

  return hasil;
};
