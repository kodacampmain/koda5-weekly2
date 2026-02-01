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

(function taskAdit2() {
  //success
  try {
    const angka = [1, 2, 3, 4, 5];
    const limaBelas = adit.processNumber(angka);
    console.log(limaBelas);
    const angka2 = [2, 4, 6, 8];
    const satu = adit.processNumber(angka2);
    console.log(satu);
  } catch (error) {
    console.log(error.message);
  }

  //failed
  try {
    const bukanAngka = ["s", "5", "4", " 7"];
    const bukan = adit.processNumber(bukanAngka);
    console.log(bukan);
  } catch (error) {
    console.log(error.message);
  }
})();

console.log("===========================================");
