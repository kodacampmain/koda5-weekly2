export function triangle(n) {
  if (typeof n !== "number" || n < 0) {
    return "parameter harus bertipe data nomor dan harus nomoe positif";
  }
  let num = "";
  for (let x = 1; x <= n; x++) {
    for (let y = 1; y <= x; y++) {
      num += y;
    }
    num += x === n ? "" : "\n";
  }
  return num;
}
