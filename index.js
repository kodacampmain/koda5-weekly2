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
 * Task Ari Ramadhan
 */

import ari from "./tasks/fakhri/ari/index.js";

console.log("===========================================");
// Use IIFE here
(function taskAri() {
  // Create triangle
  // Success
  try {
    const showTriangle = ari.createTriangle(5);
    console.log(showTriangle);
  } catch (error) {
    console.log(error.message);
  }
  // Failed;
  try {
    const showTriangle = ari.createTriangle("abc");
    console.log(showTriangle);
  } catch (error) {
    console.log(error.message);
  }

  // Create range
  // Success
  try {
    const createRange = ari.buatRentang(1, 10);
    console.log(createRange);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    const createRange = ari.buatRentang("1", 10);
    console.log(createRange);
  } catch (error) {
    console.log(error.message);
  }

  // Proccess number
  // Success
  try {
    const proccessNumber = ari.proccessNumber([1, 2, 3, 4, 5]);
    console.log(proccessNumber);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    const proccessNumber = ari.proccessNumber("1, 2,3,4,5");
    console.log(proccessNumber);
  } catch (error) {
    console.log(error.message);
  }

  // Fetch Data Then Catch
  // Success
  try {
    ari.fetchTheData(true);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    ari.fetchTheData(false);
  } catch (error) {
    console.log(error.message);
  }

  // Fetch Data Async Await
  // Success
  try {
    ari.getResponse(true);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    ari.getResponse(false);
  } catch (error) {
    console.log(error.message);
  }

  // Get Data From Server
  // Success
  try {
    ari.getDataFromServer(true, ari.proccessData);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    ari.getDataFromServer(false, ari.proccessData);
  } catch (error) {
    console.log(error.message);
  }
})();
console.log("===========================================");
