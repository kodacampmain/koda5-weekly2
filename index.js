/**
 * Task Fakhri
 */

import fakhri from "./tasks/fakhri/index.js";

console.log("===========================================");
// Use IIFE here
(function taskFakhri() {
  // Convert Celcius to Fahrenheit
  // Success
  try {
    const fahrenheit = fakhri.celciusToFahrenheit(10);
    console.log(fahrenheit);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    const fahrenheit = fakhri.celciusToFahrenheit("10", 30);
    console.log(fahrenheit);
  } catch (error) {
    console.log(error.message);
  }
  // Counting Changes Nominal
  // Success
  try {
    const changes = fakhri.cashier(250_000, 375_000);
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    const changes = fakhri.cashier("250_000", "375_000");
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
})();
console.log("===========================================");

/**
 * Task M. Fadhlul Rahman P
 */

import rahman from "./tasks/rahman/index.js";
import { processData } from "./tasks/rahman/task5.js";

console.log("===========================================");
// Use IIFE here
(function taskRahman() {
  // no 1 . print triangle
  // Success
  try {
    const printTriangle = rahman.triangle(5);
    console.log(printTriangle);
  } catch (error) {
    console.log(error.message);
  }
  // failed
  try {
    const printTriangle = rahman.triangle("abc");
    console.log(printTriangle);
  } catch (error) {
    console.log(error.message);
  }
  // failed
  try {
    const printTriangle = rahman.triangle(-1);
    console.log(printTriangle);
  } catch (error) {
    console.log(error.message);
  }
  //no 2 . buat rentang
  // contoh 1
  try {
    const printRentang = rahman.buatRentang(1,5);
    console.log(printRentang);
  } catch (error) {
    console.log(error.message);
  }
  // contoh 2
  try {
    const printRentang = rahman.buatRentang(5,10);
    console.log(printRentang);
  } catch (error) {
    console.log(error.message);
  }
  // no 3 . process numbers
  // contoh 1
  try {
    const printProcess = rahman.processNumbers([1,2,3,4,5]);
    console.log(printProcess);
  } catch (error) {
    console.log(error.message);
  }
  // contoh 2
  try {
    const printProcess = rahman.processNumbers([2,4,6,8]);
    console.log(printProcess);
  } catch (error) {
    console.log(error.message);
  }
  // no 4 . penyambungan handling then catch dan async await
  // handling then catch
  // contoh berhasil
  try {
    const thenAndCatch = rahman.thenCatch(true);
  } catch (error) {
    console.log(error.message);
  }
  // contoh gagal
  try {
    const thenAndCatch = rahman.thenCatch(false);
  } catch (error) {
    console.log(error.message);
  }
  // handling async await
  // contoh berhasil
  try {
    const asyncFunctHandle = rahman.asyncFunc(true);
  } catch (error) {
    console.log(error.message);
  }
  // contoh gagal
  try {
    const asyncFunctHandle = rahman.asyncFunc(false);
  } catch (error) {
    console.log(error.message);
  }
  // no 5. pembuatan callback processData
  // contoh sukses
  try {
    const printProcessData = rahman.getDataFromServer(true, processData);
  } catch (error) {
    console.log(error.message);
  }
  // contoh gagal
  try {
    const printProcessData = rahman.getDataFromServer(false, processData);
  } catch (error) {
    console.log(error.message);
  }
})();
console.log("===========================================");
