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
 * Task Virgil
 */

import virgil from "./tasks/virgil/index.js";

(function taskVirgil() {
  // triangle
  try {
    const triangle = virgil.triangle(5);
    console.log(triangle);
  } catch (error) {
    console.log(error.message);
  }
  // rentang
  try {
    const rentang = virgil.buatRentang(5, 10);
    console.log(rentang);
  } catch (error) {
    console.log(error.message);
  }
  //
  try {
    const process = virgil.processNumbers([1, 3, 5, 9]);
    console.log(process);
  } catch (error) {
    console.log(error.message);
  }
  // then-catch
  try {
    const thenCatch = virgil.thenCatch();
    console.log(thenCatch);
  } catch (error) {
    console.log(error.message);
  }
  // // async - await;
  try {
    const async = virgil.fetchAsync();
    console.log(async);
  } catch (error) {
    console.log(error.message);
  }
  // get data from server
  try {
    const getFromServer = virgil.getDataFromServer(true, virgil.processData);
    console.log(getFromServer);
  } catch (error) {
    console.log(error.message);
  }
})();
console.log("===========================================");
