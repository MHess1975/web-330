/*
  Pragmatic JavaScript
  Chapter 2
  Programming Assignment

  Author:Mitchell Hess
  Date:November 16, 2026
  Filename:script.js
*/

// Create an in-memory object array for each table in the restaurant
let tables = [
  { tableNumber: 1, capacity: 2, isReserved: false },
  { tableNumber: 2, capacity: 2, isReserved: false },
  { tableNumber: 3, capacity: 4, isReserved: false },
  { tableNumber: 4, capacity: 4, isReserved: false },
  { tableNumber: 5, capacity: 6, isReserved: false },
  { tableNumber: 6, capacity: 6, isReserved: false }
];

// Create a function reserveTable
function reserveTable(tableNumber, callback, time) {
  // Find the table with the matching table number
  let table = tables.find(t => t.tableNumber === tableNumber);

  // Check if the table exists and is available
  if (table && !table.isReserved) {
    // Mark the table as reserved
    table.isReserved = true;

    // Wait for the specified time before calling the callback
    setTimeout(function () {
      callback("Table number " + tableNumber + " has been successfully reserved.");
    }, time);
  } else if (!table) {
    // Display an error if the table number does not exist
    callback("Table number " + tableNumber + " does not exist.");
  } else {
    // Display an error if the table is already reserved
    callback("Table number " + tableNumber + " is already reserved.");
  }
}

// When the form is submitted, call the reserveTable function
document
  .getElementById("reservationForm")
  .addEventListener("submit", function (e) {
    // Prevent the form from refreshing the page
    e.preventDefault();

    // Get the customer's name and selected table number
    let name = document.getElementById("name").value;
    let tableNumber = Number(document.getElementById("tableNumber").value);

    // Get the message paragraph
    let message = document.getElementById("message");

    // Call reserveTable with a callback function and a 2-second delay
    reserveTable(tableNumber, function (result) {
      message.textContent = result;
    }, 2000);
  });
