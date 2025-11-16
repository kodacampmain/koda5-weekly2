console.log("\n------------ FETCH DATA ------------\n");

const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil di simpan \n");
      }, 3000);
    } else {
      reject("Gagal mengambil data \n");
    }
  });
};

//then catch digunakan untuk menangani fungsi promise yang mana berjalan secara asynchronous, then akan menangani keberhasilan yaitu resolve, dan catch akan menangani kegagalan yaitu reject
export function fetchTheData(status) {
  fetchData(status)
    .then((result) => {
      console.log(result);
    })
    .catch((error) => {
      console.log(error);
    });
}

//async await digunakan juga untuk menangani fungsi promise, penggunaan async await digunakan agar lebih mudah dibaca jika dibandingkan dengan penggunaan then catch
export async function getResponse(status) {
  try {
    const result = await fetchData(status);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
