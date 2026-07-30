const { initializeDatabase } = require("./db/db.connect");
const fs = require("fs");
const Movie = require("./models/movie.model");
const { error } = require("console");
const jsonData = fs.readFileSync("movies.json", "utf-8");
const movies_Data = JSON.parse(jsonData);

//find a movie by id and delete from the db
async function deleteMovie(movieId) {
  await initializeDatabase();

  try {
    const deleteMovie = await Movie.findByIdAndDelete(movieId);
    console.log("Result:", deleteMovie);
  } catch (error) {
    console.log(error);
  }
}
deleteMovie("6a60206d0695e82b69b52c9f");
async function deleteMovieFromDb(movieTitle) {
  try {
    const deleteMovie = await Movie.findOneAndDelete({ title: movieTitle });
    console.log("Result", deleteMovie);
  } catch (error) {
    console.log("error in movie deletion", error);
  }
}
deleteMovieFromDb("3 Idiots");
