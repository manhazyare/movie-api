//getting elements from the dom
const searchInput = document.getElementById("search-movie");
const searchBtn = document.getElementById("search-btn");
const displayMovie = document.getElementById("display-movie");
const apiKey = `219010f3`;

searchBtn.addEventListener("click", () => {
  const movieTitle = searchInput.value.trim();
  fetch(` https://www.omdbapi.com/?s=${movieTitle}&apikey=${apiKey}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);

      const movie = data.Search.slice(0, 3);

      const movieDetails = movie.map((movie) => {
        return fetch(
          `https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${apiKey}`,
        ).then((response) => response.json());
      });
      Promise.all(movieDetails).then((details) => {
      
        displayMovie.innerHTML = details
          .map((movie) => {
            return `
                    <div class="movie-card">
                      <div class="movie-img">
                        <img class="img" src="${movie.Poster}" alt="${movie.Title}">
                      </div>

                      <div class="movie-info">
                        <h3>${movie.Title}</h3>
                        <button class="watchlist-btn" data-id="${movie.imdbID}"> + Watchlist</button>
                        <div class="movie-meta">
                          <span>${movie.Year}</span>
                          <span>${movie.Type}</span>
                          <span>⭐ ${movie.imdbRating}</span>
                        </div>
                        <p>${movie.Plot}</p>
                      </div>
                    </div>`;
          })
          .join("");
        displayMovie.addEventListener("click", (e) => {
          if (e.target.classList.contains("watchlist-btn")) {
            const movieId = e.target.dataset.id;

            const selectedMovie = details.find(
              (movie) => movieId === movie.imdbID,
            );
            addToWatchList(selectedMovie);
          }
        });
      });
    });
});

//
function addToWatchList(movie) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  const movieExits = watchlist.some((item) => item.imdbID === movie.imdbID);

  if (movieExits) {
    alert("Movie already in your watchlist!");
    return;
  }
  watchlist.push(movie);

  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  alert("Movie added to your watchlist!");
}
