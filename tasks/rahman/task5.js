export const getDataFromServer = (status, callback) =>{
    if(status){
        setTimeout(()=>{
            const products = [
                "Product 1",
                "Product 2",
                "Product 3"
            ]
            callback(products, null)
        }, 3000)
    }else{
        const err = new Error("Failed to fetch data")
        callback(null, err)
    }
}

export const processData = (datas, error) => {
  try {
    let data;
    if (!error) {
      for (let i = 0; i < datas.length; i++) {
        data = datas[i];
        console.log(data);
      }
    } else {
      console.log(error);
    }
  } catch (error) {
    console.log(error);
  }
};