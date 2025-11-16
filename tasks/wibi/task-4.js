/**
 * @param {*} status
 *
 * @description Sebuah fungsi fetchData yang mengembalikan Promise. Fungsi ini akan resolve
 *              dengan data "Data berhasil diambil" setelah 3 detik, atau reject dengan error
 *              "Gagal mengambil data" jika terjadi kesalahan.
 *
 * @returns {Promise}
 */
const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil di simpan");
      }, 3000);
    } else {
      reject("Gagal mengambil data");
    }
  });
};

export function fetchingData(status) {
  /**
   * @name then-catch
   * @description Then-catch adalah sebuah promise intance untuk menangani resolve dan reject, resolve di tangani oleh
   *              then() dan reject ditangani oleh catch()
   */
  fetchData(status)
    .then((res) => {
      console.log(res);
    })
    .catch((error) => {
      console.log(error);
    });

  /**
   * @name async-await
   * @description Async-await adalah salah satu fitur yang mempermudah dalam menangani proses asynchronus dan solusi lain
   *              untuk menangani promise. async itu mengubah function seolah-olah berjalan secara synchronus, await itu
   *              menunda eksekusi hingga proses asynchronus selesai.
   */
  async function asyncAwait(s) {
    try {
      const res = await fetchData(s);
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  }

  asyncAwait(status);
}
