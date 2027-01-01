const moviesContainer = document.getElementById("movies");
const apiKey = "e4cbba917183bdfc9a0c7ae8bb1a6cf9";
let moviesController;

const fetchMovieGenres = async () => {
  const url = `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}&language=en-US`;
  try {
    const response = await fetch(url);
    const responseData = await response.json();
    const genres = responseData.genres;
    return genres;
  } catch (error) {
    return;
  }
};

const fetchPopularMovies = async () => {
  const url = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`;
  try {
    const allGenres = await fetchMovieGenres();
    if (moviesController) {
      moviesController.abort();
    }
    moviesController = new AbortController();
    const requestController = moviesController;
    const response = await fetch(url, { signal: requestController.signal });
    const responseData = await response.json();
    const moviesList = responseData.results;
    moviesList.forEach((movie) => {
      let title = movie.title;
      let rating = movie.vote_average;
      let posterPath = movie.poster_path;
      let genreIds = movie.genre_ids;
      renderMovieCard(title, rating, posterPath, genreIds, allGenres);
    });
  } catch (error) {
    console.log(error);
  }
};
fetchPopularMovies();

const getGenreNames = (genresArray, allGenres) => {
  const genreNames = genresArray.map((movie) => {
    const matchedGenre = allGenres.find(
      (genresId) => genresId.id === movie,
    );
    return matchedGenre?.name ?? "not found";
  });
  return genreNames;
};

const renderMovieCard = (title, score, poster, genresId, allGenres) => {
  const genresName = getGenreNames(genresId, allGenres);
  const creatArticle = document.createElement("article");
  const creatImage = document.createElement("img");
  const informationCart = document.createElement("div");
  const genresBox = document.createElement("div");
  const movieName = document.createElement("h2");
  const genres = document.createElement("span");
  const footerCart = document.createElement("div");
  const scoreBox = document.createElement("div");
  const starIcon = document.createElement("span");
  const scoreNumber = document.createElement("span");
  const infoButton = document.createElement("button");
  starIcon.textContent = "⭐";
  scoreNumber.textContent = `${score}`;
  infoButton.textContent = "View Info";
  infoButton.classList.add("movie-card__details-button");
  informationCart.classList.add("movie-card__info");
  movieName.classList.add("movie-card__title");
  footerCart.classList.add("movie-card__footer");
  scoreBox.classList.add("movie-card__rating");
  scoreBox.append(starIcon, scoreNumber);
  footerCart.append(scoreBox, infoButton);
  movieName.textContent = `${title}`;
  genresBox.classList.add("movie-card__genres");
  genres.textContent = `${genresName.join("/ ")}`;
  informationCart.append(movieName, genresBox);
  genresBox.append(genres);
  creatImage.src = `https://image.tmdb.org/t/p/w500${poster}`;
  creatImage.alt = `${title} poster`;
  creatImage.classList.add("movie-card__poster");
  creatArticle.append(creatImage, informationCart, footerCart);
  creatArticle.classList.add("movie-card");
  moviesContainer.append(creatArticle);
  if (movieName.textContent.length > 17) {
    movieName.classList.add("movie-card__title--scroll");
  }
};
