/**
 * @param {*} status 
 * @param {processData} callback 
 * 
 * @description Sebuah fungsi bernama getDataFromServer mensimulasikan pengambilan data dari server
 *              dengan setTimeout dan menerima callback yang akan di panggil setelah data berhasil
 *              diambil.
 */
const getDataFromServer = (status, callback) => {
  if (status) {
    setTimeout(() => {
      const products = ["Product 1", "Product 2", "Product 3"];

      callback(products, null);
    }, 3000);
  } else {
    const err = new Error("Failed to fetch data");
    callback(null, err);
  }
};

/**
 * @callback processData
 * @param {*} data 
 * @param {*} err 
 * 
 * @description Sebuah function callback bernama processData untuk handling error dengan menggunakan
 *              try-catch dan meng-outputkan data dari parameter callback hasil pemanggilan getDataFromServer.
 */
function processData(data, err) {
  try {
    if (err) {
      throw Error(err);
    }

    const res = data;
    console.log(res);
  } catch (error) {
    console.log(error.message);
  }
}

export function startGetData(status) {
  getDataFromServer(status, processData);
}
