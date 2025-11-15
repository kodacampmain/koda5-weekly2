export function buatRentang(mulai, selesai) {
  if (
    typeof mulai !== "number" ||
    typeof selesai !== "number" ||
    mulai % 1 !== 0 ||
    selesai % 1 !== 0
  ) {
    throw new Error("Parameter harus berupa angka bulat");
  }

  let result = "";
  for (let i = mulai; i <= selesai; i++) {
    result += i;
    if (i !== selesai) result += ", ";
  }

  return result;
}