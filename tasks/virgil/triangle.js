export const triangle = (number) => {
  if (isNaN(number) || number <= 0) {
    console.log("Parameter harus bertipe nomor dan harus nomor positif");
    return;
  }

  let output = "";
  for (let i = 1; i <= number; i++) {
    for (let j = 1; j <= i; j++) {
      output = output + j + " ";
    }
    output = output + "\n";
  }

  return output;
};
