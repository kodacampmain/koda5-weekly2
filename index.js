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
 * Task Wibi
 */

import wibi from "./tasks/wibi/index.js";

console.log("===========================================");
// Use IIFE here
(function taskWibi() {
  // Triangle
  // Success
  try {
    const changes = wibi.triangle(10);
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    const changes = wibi.triangle("10");
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
  // BuatRentang
  try {
    const changes = wibi.buatRentang(1, 10);
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
  // ProcessNumbers
  try {
    const changes = wibi.processNumbers([1, 2, 3, 4, 5]);
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
  // FetchData
  // Success
  try {
    wibi.fetchingData(200);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    wibi.fetchingData();
  } catch (error) {
    console.log(error.message);
  }
  // GetDataFromServer
  // Success
  try {
    wibi.startGetData(200);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    wibi.startGetData();
  } catch (error) {
    console.log(error.message);
  }
})();
console.log("===========================================");
