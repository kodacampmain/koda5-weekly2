console.log("\n------------ GET DATA FROM SERVER ------------\n");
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

export async function proccessData(arrProducts, error) {
  try {
    if (error) {
      throw (
        "========== !!! ERROR !!! ========== " +
        error +
        " ========== !!! ERROR !!! =========="
      );
    }

    arrProducts.forEach((arrProducts, index) => {
      console.log(`=================================
        Data ke ${index + 1} : + ${arrProducts} \n`);
    });
  } catch (error) {
    console.log(error);
  }
}
