export function processNumbers(inputArray){
    let sum = 0;
    let result;
    let arrOdd = [];
    for (let i = 0; i < inputArray.length; i++) {
        if(typeof inputArray[i] !== "number"){
            return `parameter harus bertipe data nomor`;
        }
    sum += inputArray[i];
        if(inputArray[i] % 2 !== 0){
            arrOdd.push(inputArray[i]);
        }
    }
    if(sum % 2 === 0){
        sum = 1
        result = sum
    } else{
        result = arrOdd.reduce((
            accumulator, currentValue) => 
                accumulator * currentValue, 1);
    }
    
    return result; 
}