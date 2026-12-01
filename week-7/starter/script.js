"use strict";

const chefs = [
  { name: "Chef A", specialty: "Italian cuisine", location: "New York" },
  { name: "Chef B", specialty: "French cuisine", location: "Paris" },
  { name: "Chef C", specialty: "Japanese cuisine", location: "Tokyo" }
];

// Shared variable used by all three asynchronous requests.
// Each completed request overwrites the previous chef.
let currentChef;

// Starts an asynchronous request for a chef.
function retrieveChef(index, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(chefs[index]), delay);
  });
}

async function displayChef(index, delay) {
  // Each request updates the same shared variable.
  currentChef = await retrieveChef(index, delay);

  // The delayed callback reads currentChef when it executes.
  // Another request may have already overwritten its value.
  setTimeout(() => {
    const el = document.getElementById(`chef${index + 1}`);

    el.innerHTML = `<h2>${currentChef.name}</h2>
                    <p>Specialty: ${currentChef.specialty}</p>
                    <p>Location: ${currentChef.location}</p>`;
  }, 500);
}

async function displayChefs() {
  const delays = [600, 900, 1200];

  // All three requests start without waiting for one another.
  // This allows currentChef to be overwritten before
  // the delayed DOM updates execute.
  chefs.forEach((chef, index) => {
    displayChef(index, delays[index]);
  });
}

displayChefs();





