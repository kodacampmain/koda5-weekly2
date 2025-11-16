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
