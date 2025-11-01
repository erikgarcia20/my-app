import { useEffect, useState } from "react";
import "./App.css";
const API_KEY = "655cc7e07dd132e4c0f877cce10ae761";
const IMG_URL = "https://image.tmdb.org/t/p/w500";
const BASE_POPULAR_URL = "https://api.themoviedb.org/3/movie/popular";
function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [pageCurrent, setPageCurrent] = useState(1);
  const [pageMax, setPageMax] = useState(1);
  const [query, setQuery] = useState("");
  const [sortOption, setSortOption] = useState("");
  useEffect(() => {
    fetchMovies(pageCurrent);
  }, [pageCurrent]);
  const fetchMovies = async (page = 1) => {
    const url = `${BASE_POPULAR_URL}?api_key=${API_KEY}&page=${page}`;
    const res = await fetch(url);
    const data = await res.json();
    setMovies(data.results || []);
    setFilteredMovies(data.results || []);
    setPageMax(data.total_pages);
  };
  const filterMovies = (searchQuery) => {
    const queries = searchQuery.toLowerCase();
    const filtered = movies.filter((m) =>
      m.title.toLowerCase().includes(queries)
    );
    setFilteredMovies(filtered);
  };
  const sortMovies = (option) => {
    if (!filteredMovies.length) return;
    const sorted = [...filteredMovies];
    switch (option) {
      case "date-asc":
        sorted.sort(
          (a, b) => new Date(a.release_date) - new Date(b.release_date)
        );
        break;
      case "date-desc":
        sorted.sort(
          (a, b) => new Date(b.release_date) - new Date(a.release_date)
        );
        break;
      case "rating-asc":
        sorted.sort((a, b) => a.vote_average - b.vote_average);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.vote_average - a.vote_average);
        break;
      default:
        break;
    }
    setFilteredMovies(sorted);
  };
  const handleSearch = (e) => {
    const number = e.target.value;
    setQuery(number);
    filterMovies(number);
  };
  const handleSortChange = (e) => {
    const number = e.target.value;
    setSortOption(number);
    sortMovies(number);
  };
  return (
    <div className="App">
      <header>
        <h1>Movie Explorer</h1>
      </header>
      <section className="controls">
        <input type="text" id="inputsearch" placeholder="Search for a movie..." value={query} onChange={handleSearch}/>
        <select id="sort" value={sortOption} onChange={handleSortChange}>
          <option value="">Sort By</option>
          <option value="date-asc">Release Date (Asc)</option>
          <option value="date-desc">Release Date (Desc)</option>
          <option value="rating-asc">Rating (Asc)</option>
          <option value="rating-desc">Rating (Desc)</option>
        </select>
      </section>
      <main id="showmovies">
        {filteredMovies.map((movie) => {
          const poster = movie.poster_path
            ? `${IMG_URL}${movie.poster_path}`
            : "https://via.placeholder.com/200x300?text=No+Image";
          const rating = movie.vote_average
            ? movie.vote_average.toFixed(1)
            : "";
          const releaseDate = movie.release_date || "";
          return (
            <div className="moviebox" key={movie.id}>
              <img src={poster} alt={movie.title} />
              <h3>{movie.title}</h3>
              <p>Release Date: {releaseDate}</p>
              <p>Rating: {rating}</p>
            </div>
          );
        })}
      </main>
      <div className="pagination">
        <button id="previous-button" disabled={pageCurrent <= 1} onClick={() => setPageCurrent(pageCurrent - 1)}> Previous </button>
        <span id="page-number"> Page {pageCurrent} of {pageMax} </span>
        <button id="next-button" disabled={pageCurrent >= pageMax} onClick={() => setPageCurrent(pageCurrent + 1)}> Next </button>
      </div>
    </div>
  );
}
export default App;