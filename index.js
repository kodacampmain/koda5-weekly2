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
 * Tasks Adit
 */

import adit from "./tasks/adit/index.js";

(function taskAdit3() {
  //succses
  try {
    const buat = adit.buatRentang(1, 5);
    console.log(buat);
    const buat2 = adit.buatRentang(5, 10);
    console.log(buat2);
  } catch (error) {
    console.log(error.message);
  }

  //failed
  try {
    const buat = adit.buatRentang("k", 5);
    console.log(buat);
  } catch (error) {
    console.log(error.message);
  }
})();
console.log("===========================================");
