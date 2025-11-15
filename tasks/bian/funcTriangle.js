export function triangle(value) {
  if (typeof value !== "number" || value <= 0) {
    throw new Error("Parameter harus bertipe nomor dan harus positif");
  }

  let result = "";
  for (let i = 1; i <= value; i++) {
    for (let j = 1; j <= i; j++) {
      result += j;
    }
    result += (i === value ? "" : "\n");
  }

  return result;
}