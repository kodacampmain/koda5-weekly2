export const getDataFromServer = (status, callback) => {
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

export const processData = (datas, error) => {
  try {
    if (error) {
      throw error; // ditangkap try/catch
    }

    datas.forEach((item) => {
      console.log(item);
    });
  } catch (error) {
    console.log(error.message);
  }
};

// output data dari parameter callback
