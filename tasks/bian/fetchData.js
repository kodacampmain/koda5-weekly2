export function fetchData(status) {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil diambil");
      }, 3000);
    } else {
      reject("Gagal mengambil data");
    }
  });
}

// handling then-cath
// then digunakan untuk menangani hasil Promise ketika sukses
// catch digunakan untuk menangani error
export function thenCatch() {
  fetchData(true)
    .then((result) => console.log("Then-Catch Result:", result))
    .catch((error) => console.log("Then-Catch Error:", error));
}

// handling async-await
// async digunakan untuk menandai fungsi bersifat asynchronous
// await digunakan untk menunggu hasil Promise
// try-catch digunakan untuk menangani sukses dan error secara rapi
export async function asyncAwait() {
  try {
    const result = await fetchData(true);
    console.log("Async-Await Result:", result);
  } catch (error) {
    console.log("Async-Await Error:", error);
  }
}