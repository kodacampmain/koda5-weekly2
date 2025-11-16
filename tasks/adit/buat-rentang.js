export const buatRentang = (a, b) => {
  if (typeof a !== "number" || typeof b !== "number") {
    return "bilangan harus angka";
  }
  let hasil = "";
  for (let i = a; i <= b; i++) {
    hasil = hasil + i;

    if (i < b) {
      hasil = hasil + ", ";
    }
  }
  return hasil;
};
