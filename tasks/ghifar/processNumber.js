export function prosesNumber(arr) {
  const ganjil = arr.filter((num) => num % 2 === 1);
  //   console.log(ganjil);
  let num = 1;
  if (ganjil !== undefined) {
    for (let i = 0; i < ganjil.length; i++) {
      num = num * ganjil[i];
    }
  }
  return num;
}

