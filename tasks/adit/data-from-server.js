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

export const processData = (data, error) => {
  try {
    if (error) throw error;

    console.log("Data dari server:");
    console.log(data);
  } catch (err) {
    console.log("terjadi error:");
    console.log(err.message);
  }
};
