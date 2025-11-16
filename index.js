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
 * Task Ghifar
 */
import ghifar from "./tasks/ghifar/index.js";
console.log("=====================ghifar======================");
(async function taskGhifar() {
  //task 1. triangle
  try {
    const task1 = ["abc", -1, 1, 2, 5];
    console.log("\ntask 1. triangle");
    task1.forEach((idx) => {
      console.log(ghifar.triangle(idx));
    });
  } catch (error) {
    console.log(error);
  }
  //task 2. buat rentang
  try {
    console.log("\n\ntask 2. buat rentang");
    console.log(ghifar.buatRentan(1, 5));
    console.log(ghifar.buatRentan(6, 10));
  } catch (error) {
    console.log(error);
  }
  //task 3. process number
  try {
    console.log("\n\ntask 3. process number");
    console.log(ghifar.prosesNumber([1,2,3,4,5]));
    console.log(ghifar.prosesNumber([2,4,6,8]));
  } catch (error) {
    console.log(error);
  }
  //task 4. fecth data
  try {
    console.log("\n\ntask 4. fetch data");
    ghifar.thenCatch(true);
    ghifar.asyncAwait(false);
  } catch (error) {
    console.log(error);
  }
  //task 5. get data from server
  try {
    console.log("\n\ntask 5. get data from server");
    ghifar.getDataFromServer(true, ghifar.processData);
    ghifar.getDataFromServer(false, ghifar.processData);
  } catch (error) {
    console.log(error);
  }
})();
console.log("=====================ghifar======================");
