// ===============
// PROMISE FUNCTION
// ===============
const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil disimpan");
      }, 3000);
    } else {
      reject("Gagal mengambil data");
    }
  });
};

// ===============
// THEN CATCH
// ===============
export const thenCatch = () => {
  return fetchData(true)
    .then((result) => {
      console.log(result);
    })
    .catch((error) => {
      console.log(error);
    })
    .finally(() => {
      console.log("Selesai");
    });
};

// ===============
// ASYNC AWAIT
// ===============
export const fetchAsync = async () => {
  try {
    const getData = await fetchData(true);
    console.log(getData);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("selesai");
  }
};
