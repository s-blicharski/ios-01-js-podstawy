// Zadanie 6 - Katalog filmów do obejrzenia
// Co działa: filter() x2 (nieobejrzane, ocena > 8.0), map() (tytuły), raport.
// Rozszerzenie własne: wskazanie najwyżej ocenionego filmu (reduce).
// Największa trudność: warunek `rating > 8.0` nie obejmuje samej 8.0 (Dune wypada) -
//   trzeba było świadomie zdecydować, czy próg jest ostry, czy nieostry.

const movies = [
  { title: "Arrival", category: "sci-fi", rating: 8.1, watched: true },
  { title: "Whiplash", category: "drama", rating: 8.5, watched: false },
  { title: "Dune", category: "sci-fi", rating: 8.0, watched: false },
  { title: "Inside Out", category: "animation", rating: 8.1, watched: true },
];

const unwatched = movies.filter((movie) => !movie.watched);
const highRated = movies.filter((movie) => movie.rating > 8.0);
const highRatedTitles = highRated.map((movie) => movie.title);

console.log("=== Katalog filmów ===");
console.log("Nieobejrzane:", unwatched.map((m) => m.title).join(", "));
console.log("Ocena > 8.0:", highRatedTitles.join(", "));

const bestMovie = movies.reduce((best, movie) => (movie.rating > best.rating ? movie : best));
console.log(`Najwyżej oceniony: ${bestMovie.title} (${bestMovie.rating})`);
