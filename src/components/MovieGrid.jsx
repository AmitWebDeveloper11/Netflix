import styled from 'styled-components';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
  gap: 20px;
  margin-top: 25px;
  padding: 120px 90px 120px;
  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
    margin-top: 60px;
    padding: 80px 10px;
    gap: 15px;
  }
`;

const MovieCard = styled.div`
  position: relative;
  transition: transform 0.3s;
  &:hover {
    transform: scale(1.08);
  }
`;

const Poster = styled.img`
  width: 90%;
  border-radius: 5px;
  @media (max-width: 600px) {
    margin-top: 5px;
  }
`;

const Title = styled.h3`
  font-size: 1rem;
  margin: 10px 0 5px;
  text-align: center;
`;

const DownloadButton = styled.button`
  width: 100%;
  background-color: #e50914;
  color: white;
  padding: 8px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9rem;
  &:hover {
    background-color: #c40812;
  }
`;

const MoreButton = styled.button`
  display: block;
  margin: 20px auto;
  background-color: #e50914;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  &:hover {
    background-color: #c40812;
  }
`;

const ErrorMessage = styled.p`
  text-align: center;
  font-size: 1.2rem;
  margin-top: 100px;
`;

function MovieGrid({ movies, error, onMoreMovies, genre }) {
  // Filter movies by selected genre (if genre is provided)
  const filteredMovies = genre
    ? movies.filter((movie) => movie.genre_ids.includes(Number(genre)))
    : movies;

  if (error) {
    return <ErrorMessage>Error: {error}</ErrorMessage>;
  }

  if (!filteredMovies.length) {
    return <div className="spinner"></div>;
  }

  return (
    <>
      <Grid>
        {filteredMovies.map((movie) =>
          movie.poster_path ? (
            <MovieCard key={movie.id}>
              <Poster
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt={movie.title || movie.name}
              />
              <Title>{movie.title || movie.name}</Title>
              <DownloadButton
                onClick={() => alert('Download not available. TMDB does not provide movie files.')}
              >
                Download
              </DownloadButton>
            </MovieCard>
          ) : null
        )}
      </Grid>
      {onMoreMovies && (
        <MoreButton onClick={onMoreMovies}>More Movies</MoreButton>
      )}
    </>
  );
}

export default MovieGrid;