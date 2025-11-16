export function buatRentang(start, stop){
  if(typeof start !== "number") {
    return `parameter harus bertipe data nomor`;
  }

  if(typeof stop !== "number" ) {
    return `parameter harus bertipe data nomor`;
  }

  let rentang = "";
  let result
  for(let i = start; i <= stop; i++){
    rentang += i + ",";
    result = rentang.slice(0,-1)
 }

 return result;
}