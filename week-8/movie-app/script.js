/*
  Pragmatic JavaScript
  Chapter 4
  Programming Assignment

  Author:Mitchell Hess
  Date:December 9, 2026
  Filename:script.js
*/

"use strict";

const movies = [
  {
    title: "The Shawshank Redemption",
    director: "Frank Darabont",
    year: 1994,
    synopsis: "Two imprisoned men form a friendship over several years while finding hope and redemption."
  },
  {
    title: "Jurassic Park",
    director: "Steven Spielberg",
    year: 1993,
    synopsis: "A theme park featuring cloned dinosaurs becomes dangerous when the security systems fail."
  },
  {
    title: "Back to the Future",
    director: "Robert Zemeckis",
    year: 1985,
    synopsis: "A teenager travels back in time in a modified DeLorean and accidentally changes his parents' future."
  },
  {
    title: "The Dark Knight",
    director: "Christopher Nolan",
    year: 2008,
    synopsis: "Batman faces a dangerous criminal known as the Joker, who threatens Gotham City."
  },
  {
    title: "Forrest Gump",
    director: "Robert Zemeckis",
    year: 1994,
    synopsis: "A kind-hearted man experiences several important moments in American history."
  }
];


function fetchMovie(title) {
  // Return a Promise to simulate retrieving movie information
  return new Promise((resolve, reject) => {

    // Simulate a network delay of one second
    setTimeout(() => {

      // Find the movie that matches the entered title
      const movie = movies.find(
        movie => movie.title.toLowerCase() === title.toLowerCase()
      );

      // Resolve the Promise if the movie is found
      if (movie) {
        resolve(movie);
      } else {
        // Reject the Promise if the movie is not found
        reject(new Error("Movie not found. Please try another title."));
      }

    }, 1000);
  });
}

document.getElementById("movie-form").addEventListener("submit", async (event) => {
  // Prevent the form from refreshing the webpage
  event.preventDefault();

  // Get the movie title entered by the user
  const title = document.getElementById("title-input").value.trim();

  // Get the HTML elements used to display movie information
  const movieTitle = document.getElementById("movie-title");
  const movieDirector = document.getElementById("movie-director");
  const movieYear = document.getElementById("movie-year");
  const movieSynopsis = document.getElementById("movie-synopsis");
  const errorMessage = document.getElementById("error-message");

  // Clear previous movie information and error messages
  movieTitle.textContent = "";
  movieDirector.textContent = "";
  movieYear.textContent = "";
  movieSynopsis.textContent = "";
  errorMessage.textContent = "";

  try {
    // Wait for the movie information to be retrieved
    const movie = await fetchMovie(title);

    // Display the movie information on the webpage
    movieTitle.textContent = movie.title;
    movieDirector.textContent = "Director: " + movie.director;
    movieYear.textContent = "Release Year: " + movie.year;
    movieSynopsis.textContent = "Synopsis: " + movie.synopsis;

  } catch (error) {
    // Display an error message if the movie cannot be found
    errorMessage.textContent = error.message;
  }
});
