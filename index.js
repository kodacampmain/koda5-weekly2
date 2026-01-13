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
 * Task Adit
 */
import adit from "./tasks/adit/index.js";
console.log("===========================================");

(function taskAdit4() {
  //then catch
  //  then() menangani hasil sukses dari promise
  // catch() menangani error jika promise gagal
  adit
    .fetchData(true)
    .then((oke) => {
      console.log("then-catch:", oke);
    })
    .catch((error) => {
      console.log("then-catch:", error);
    });

  //async await
  // async await membuat penulisan Promise lebih rapi seperti kode sinkron
  // try menangkap sukses (resolve)
  // catch menangkap error (reject)
  const getData = async () => {
    try {
      const hasil = await adit.fetchData(false);
      console.log("async-await:", hasil);
    } catch (error) {
      console.log("async-await:", error);
    }
  };

  getData();
})();
console.log("===========================================");
