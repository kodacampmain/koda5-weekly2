export const buatRentang = (num1, num2) => {
  // jika angka kedua lebih kecil dari angka pertama → salah
  if (num2 < num1) {
    console.log("angka kedua tidak boleh kecil dari pertama");
    return;
  }

  let output = "";
  for (let i = num1; i <= num2; i++) {
    output += i + " ";
  }

  return output;
};

// buatRentang();
