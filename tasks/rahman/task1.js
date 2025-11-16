export function triangle(n){
  if(typeof n !== "number") {
    return `parameter harus bertipe data nomor dan harus nomor positif`;
  }

  if(n <= 0 ) {
    return `parameter harus bertipe data nomor dan harus nomor positif`;
  }

  let result = "";
  for(let i = 1; i <= n; i++){
    let row = "";
    for(let j = 1; j <= i; j++){
     row += j;
   }
   result += row + "\n";
 }

 return result;
}