/*
  Pragmatic JavaScript
  Chapter 3
  Programming Assignment

  Author:Mitchell Hess
  Date:November 30, 2026
  Filename:script.js
*/

"use strict";


// Define an array containing information about three chefs
let chefs = [
  {
    name: "Gordon",
    specialty: "French Cuisine",
    weakness: "Making desserts",
    restaurantLocation: "The Grand Bistro, Chicago"
  },
  {
    name: "Marcus",
    specialty: "Italian Cuisine",
    weakness: "Cooking seafood",
    restaurantLocation: "Bella Cucina, New York"
  },
  {
    name: "Sofia",
    specialty: "Mexican Cuisine",
    weakness: "Preparing pastries",
    restaurantLocation: "Casa Fiesta, Dallas"
  }
];

// Retrieve the first chef's information after a 2-second delay
function retrieveChef1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(chefs[0]);
    }, 2000);
  });
}


 // Retrieve the second chef's information after a 4-second delay
function retrieveChef2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(chefs[1]);
    }, 4000);
  });
}


 // Retrieve the third chef's information after a 6-second delay
function retrieveChef3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(chefs[2]);
    }, 6000);
  });
}


// Retrieve all three chefs and wait for every Promise to settle
Promise.allSettled([
  retrieveChef1(),
  retrieveChef2(),
  retrieveChef3()
]).then((results) => {

  // Get the HTML containers for each chef
  let chefContainers = [
    document.getElementById("chef1"),
    document.getElementById("chef2"),
    document.getElementById("chef3")
  ];

  // Check each Promise result and update the webpage
  results.forEach((result, index) => {

    // Display chef information when the Promise is fulfilled
    if (result.status === "fulfilled") {
      let chef = result.value;

      chefContainers[index].innerHTML = `
        <h2>${chef.name}</h2>
        <p><strong>Specialty:</strong> ${chef.specialty}</p>
        <p><strong>Weakness:</strong> ${chef.weakness}</p>
        <p><strong>Restaurant:</strong> ${chef.restaurantLocation}</p>
      `;

    } else {

      // Display an error message when the Promise is rejected
      chefContainers[index].innerHTML = `
        <p class="error-message">
          Unable to retrieve chef information. Please try again.
        </p>
      `;
    }
  });
});
