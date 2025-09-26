import { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import Header from './components/Header';
import MovieGrid from './components/MovieGrid';
import Footer from './components/Footer';
import { requests } from './requests';

const AppContainer = styled.div`
  background-color: #141414;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [genre, setGenre] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const initialPages = 2; // Fetch 2 pages initially (40 movies)
  const maxPages = 10; // Cap at 10 pages for "More Movies" (200 movies)

  const fetchMovies = async (query, genreId, countryCode, pages) => {
    setLoading(true);
    setError(null);
    try {
      const requestsArray = [];
      for (let i = 1; i <= pages; i++) {
        let url;
        if (query) {
          url = requests.fetchSearch(query) + `&page=${i}`;
        } else {
          url = requests.fetchFiltered(genreId, countryCode, i);
        }
        requestsArray.push(axios.get(url));
      }
      console.log(`Fetching ${pages} pages for ${query || 'filtered'}...`);
      const responses = await Promise.all(requestsArray);
      const allMovies = responses
        .flatMap((response) => response.data.results)
        .filter((movie) => movie.poster_path);
      // Sort A to Z by title or name
      allMovies.sort((a, b) =>
        (a.title || a.name || '').localeCompare(b.title || b.name || '')
      );
      console.log('Fetched movies:', allMovies);
      setMovies(allMovies);
      setTotalPages(responses[0].data.total_pages || 1);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching movies:', err.message);
      setError('Failed to load movies. Check your API key or internet connection.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies('', '', '', initialPages); // Fetch 40 popular movies on load
  }, []);

  const handleSearch = ({ query, genre, country }) => {
    setSearchTerm(query);
    setGenre(genre);
    setCountry(country);
    setPage(1);
    if (query.length > 2) {
      console.log(`Searching for: ${query}`);
      fetchMovies(query, '', '', initialPages);
    } else {
      console.log('Applying filters:', { genre, country });
      fetchMovies('', genre, country, initialPages);
    }
  };

  const handleMoreMovies = () => {
    setPage((prev) => prev + 1);
    fetchMovies(searchTerm, genre, country, Math.min(page + 1, maxPages));
  };

  return (
    <AppContainer>
      <div>
        <Header onSearch={handleSearch} />
        {loading ? (
          <div className="spinner"></div>
        ) : (
          <MovieGrid
            movies={movies}
            error={error}
            onMoreMovies={page < maxPages ? handleMoreMovies : null}
            genre={genre}
          />
        )}
      </div>
      <Footer />
    </AppContainer>
  );
}

export default App;