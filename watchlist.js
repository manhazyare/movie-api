const displayMovie = document.getElementById("display-movie");

function getMovie() {
  const movieGet = JSON.parse(localStorage.getItem("watchlist")) || [];
  displayMovie.innerHTML = movieGet
    .map((movie) => {
      return `
        <div class="movie-card">
          <div class="movie-img">
            <img class="img" src="${movie.Poster}" alt="${movie.Title}">
          </div>
          <div class="movie-info">
            <h3>${movie.Title}</h3>
            <button class="watchlist-btn" data-id="${movie.imdbID}">
              Remove
            </button>
            <div class="movie-meta">
              <span>${movie.Year}</span>
              <span>${movie.Type}</span>
              <span>⭐ ${movie.imdbRating}</span>
            </div>
            <p>${movie.Plot}</p>
          </div>
        </div>
      `;
    })
    .join("");
}

function removeMovie(movieId) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  watchlist = watchlist.filter((movie) => {
    return movie.imdbID !== movieId;
  });
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  getMovie();
}

// Attach the event listener once outside getMovie()
displayMovie.addEventListener("click", (event) => {
  if (event.target.classList.contains("watchlist-btn")) {
    const movieId = event.target.dataset.id;
    removeMovie(movieId);
  }
});

getMovie();
