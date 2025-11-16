export const getDataFromServer = (status, callback) => {
  if (status) {
    setTimeout(() => {
      const products = ["product 1", "product 2", "product 3"];
      callback(products, null);
    }, 3e3);
  } else {
    const err = new Error("Failed to fecth data");
    callback(null, err);
  }
};

export const processData = (data, error) => {
  try {
    data.map((item) => console.log(item));
  } catch {
    console.log(error.message);
  }
};

// getDataFromServer(true, processData);
