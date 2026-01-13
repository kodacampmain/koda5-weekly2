export const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      // delay 3 detik
      setTimeout(() => {
        resolve("Data berhasil diambil");
      }, 3000);
    } else {
      reject("Gagal mengambil data");
    }
  });
};
