const API_KEY = '490b89cea60fc161d94301dbb67dea49'; // Replace with your TMDB API key
const baseURL = 'https://api.themoviedb.org/3';

// TMDB genre IDs (Mythology mapped to Fantasy)
export const genres = {
  Action: 28,
  Adventure: 12,
  Comedy: 35,
  Horror: 27,
  'Sci-Fi': 878,
  Romance: 10749,
  Mystery: 9648,
  History: 36,
  Mythology: 14, // Fantasy
};

export const countries = ['US', 'IN', 'GB', 'JP', 'FR', 'KR']; // Add more as needed

export const requests = {
  fetchSearch: (query) =>
    `${baseURL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`,
  fetchPopular: `${baseURL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`,
  fetchFiltered: (genreId, country, page) =>
    `${baseURL}/discover/movie?api_key=${API_KEY}&language=en-US&page=${page}${
      genreId ? `&with_genres=${genreId}` : ''
    }${country ? `&with_origin_country=${country}` : ''}`,
};