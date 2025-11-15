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


// Task Bian
import bian from "./tasks/bian/index.js";

console.log("===========================================");

(function taskBian() {
  console.log("\n --- 1. Fungsi Triangle ---");
  try {
    const output = bian.triangle("abc");
    console.log(output);
  } catch (error) {
    console.log(error.message);
  }

  try {
    const output = bian.triangle(-1);
    console.log(output);
  } catch (error) {
    console.log(error.message);
  }

  try {
    const output = bian.triangle(1);
    console.log(output);
  } catch (error) {
    console.log(error.message);
  }

  try {
    const output = bian.triangle(2);
    console.log(output);
  } catch (error) {
    console.log(error.message);
  }

  try {
    const output = bian.triangle(5);
    console.log(output);
  } catch (error) {
    console.log(error.message);
  }

  console.log("\n --- 2. Fungsi buatRentang ---");
  try {
      const output = bian.buatRentang(1, 5);
      console.log(output);
    } catch (error) {
      console.log(error.message);
    }
  
    try {
      const output = bian.buatRentang(5, 10);
      console.log(output);
    } catch (error) {
      console.log(error.message);
    }

    console.log("\n --- 3. Fungsi processNumbers ---");
    try {
      console.log(bian.processNumbers([1, 2, 3, 4, 5]));
    } catch (error) {
      console.log(error.message);
    }

    try {
      console.log(bian.processNumbers([2, 4, 6, 8]));
    } catch (error) {
      console.log(error.message);
    }

    console.log("\n --- 4. Fungsi fetchData ---");
    console.log("=== Test fetchData (Then-Catch) ===");
    bian.thenCatch();
    
    console.log("=== Test fetchData (Async-Await) ===");
    bian.asyncAwait();

    console.log("\n --- 5. Fungsi getDataFromServer ---");
    console.log("=== Test getDataFromServer (Callback) ===");
    // sukses
    bian.getDataFromServer(true, bian.processData);
    // gagal
    bian.getDataFromServer(false, bian.processData);
})();

console.log("===========================================");