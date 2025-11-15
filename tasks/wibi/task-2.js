
export function buatRentang(mulai, selesai) {
  let str = "";

  for (let i = mulai; i <= selesai; i++) {
    i === selesai ? (str += i) : (str += i + ", ");
  }

  return str;
}
