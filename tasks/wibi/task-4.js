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
  fetchData(status)
    .then((res) => {
      console.log(res);
    })
    .catch((error) => {
      console.log(error);
    });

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
