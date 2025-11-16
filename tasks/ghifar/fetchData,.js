const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil disimpan");
      }, 3e3);
    } else {
      reject("Gagal mengambil data");
    }
  });
};

export const thenCatch = (param) => {
  fetchData(param)
    .then((res) => console.log(res))
    .catch((error) => console.log(error));
};

export const asyncAwait = async (param) => {
  try {
    const respons = await fetchData(param);
    console.log(respons);
  } catch (error) {
    console.log(error);
  }
};

/**
 * async-await adalah cara modern untuk menulis kode asynchronous yang terlihat seperti kode synchronous, membuatnya lebih mudah dibaca dan dipelihara, menggunakan kata kunci async untuk menandai fungsi dan await untuk menunggu Promise selesai.
 * then-catch adalah metode dari Promise yang lebih lama di mana then() digunakan untuk menangani hasil jika Promise berhasil dan catch() untuk menangani kesalahan jika Promise gagal.
 */
