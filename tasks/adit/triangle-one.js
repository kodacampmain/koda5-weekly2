export const triangleOne = (input) => {
  if (typeof input !== "number" || input <= 0) {
    console.log("harus bertipe nomer dan positif");
    return;
  }

  for (let i = 1; i <= input; i++) {
    let baris = "";
    for (let j = 1; j <= i; j++) {
      baris += j + " ";
    }
    console.log(baris);
  }
};
