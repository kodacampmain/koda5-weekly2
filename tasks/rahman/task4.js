const fetchData = (status) => {
    return new Promise((resolve, reject) => {
        if(status){
            setTimeout(()=>{
                resolve("Data berhasil diambil")
            },3000)
        }else{
            reject("Gagal mengambil data")
        }
    })
}
// handling dengan then catch
export function thenCatch(status){
    fetchData(status)
    .then((resolve) => {
    console.log(resolve);
    })
    .catch(function (error){
    console.log(error);
    });
}
/**
 handling then catch adalah sebuah metode yang digunakan untuk mengatasi 
 sebuah fungsi yg berjalan secara asinkronus yg menghasilkan return sebuah promises,
 ".then" dipanggil ketika promise yg di hasilkan oleh fungsi fetchdata terselesaikan(fullfiled).
 nilai resolve tersebut diteruskan ke ".then"(callback) berikutnya jika ada. catch dipanggil
 ketika promise yg direturn kan fungsi fetch data menghasilkan nilai reject/gagal
 */

// handling dengan async await
export async function asyncFunc(status) {
  try {
    let res = await fetchData(status);
    console.log(res);
  } catch (error) {
    console.log(error);
  }
}
/**
 handling async await adalah sebuah metode yang digunakan untuk mengatasi 
 sebuah fungsi yg berjalan secara asinkronus yg menghasilkan return sebuah promises.
 code "async" ini membuat proses asinkronus seakan-akan berjalan secara sinkronus, karena code
 "await" akan memnunda eksekusi hingga proses asinkronus selesai. blok try disisipkan program
 yg mungkin terjadi eror, dan blok eror akan menangkap eror tersebut, adapun blok finally
 yg digunakan untuk apapun yg terjadi pada pada blok try
 */