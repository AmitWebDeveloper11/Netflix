import { useState } from 'react';
import styled from 'styled-components';
// Assuming 'genres' is an object and 'countries' is an array of country codes
import { genres, countries } from '../requests';

// --- Styled Components Definitions ---

const Nav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background: linear-gradient(90deg, #1a1a1a 0%, #2c2c2c 100%);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
  z-index: 1000;
  transition: background-color 0.3s ease;
  min-height: 60px;

  @media (max-width: 768px) {
    padding: 10px 15px; /* Reduced padding for mobile */
  }
`;

const NavLeft = styled.div`
  display: flex;
  align-items: center;
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const A = styled.a`
  text-decoration: none;
  display: flex;
  align-items: center;
`;

const Logo = styled.h1`
  color: #e50914;
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: -1px;
  transition: transform 0.2s ease;
  margin: 0;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    font-size: 1.6rem; /* Slightly smaller logo for mobile */
  }
`;

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  flex-grow: 1;
  justify-content: flex-end;
  margin: 0 15px;

  @media (max-width: 1024px) {
    gap: 10px;
  }

  @media (max-width: 768px) {
    display: ${props => (props.isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 60px;
    left: 0;
    width: 80%;
    margin-right: 10px;
    padding: 20px 15px; /* Adjusted padding for better spacing */
    background-color: #1a1a1a;
    box-shadow: 0 5px 5px rgba(0, 0, 0, 0.5);
    z-index: 999;
    align-items: stretch; /* Ensure full-width children */
    gap: 12px; /* Slightly reduced gap for mobile */
  }
`;

const SearchInput = styled.input`
  padding: 10px 15px;
  background-color: #333;
  color: white;
  border: 1px solid #555;
  border-radius: 8px;
  width: 250px;
  font-size: 1rem;
  transition: all 0.3s ease;
  margin-right: 20px; /* Pushes select to the far right */

  &:focus {
    outline: none;
    background-color: #444;
    border-color: #e50914;
    box-shadow: 0 0 5px rgba(229, 9, 20, 0.8);
  }

  @media (max-width: 768px) {
    width: 90%;
    margin-right: 20px; /* Pushes select to the far right */
    font-size: 0.9rem; /* Slightly smaller font for mobile */
    padding: 10px 12px;
  }
`;

const Select = styled.select`
  padding: 10px;
  background-color: #333;
  color: white;
  border: 1px solid #e50914;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  width: 150px;
  margin-right: 20px; /* Pushes select to the far right */

  &:hover {
    background-color: #444;
  }

  @media (max-width: 768px) {
    width: 98%;
    margin-right: 20px; /* Pushes select to the far right */
    font-size: 0.9rem;
    padding: 10px 12px;
  }
`;

const Hamburger = styled.div`
  display: none;
  flex-direction: column;
  justify-content: space-between; /* Changed to space-between for even spacing */
  width: 30px; /* Slightly larger for better visibility */
  height: 22px; /* Adjusted height for better proportions */
  cursor: pointer;

  span {
    width: 100%;
    height: 3px;
    background-color: #e50914;
    border-radius: 2px; /* Slightly thicker border-radius */
    transition: all 0.3s ease-in-out;
  }

  /* Hamburger to X transformation */
  ${props => props.isOpen && `
    span:nth-child(1) {
      transform: rotate(-45deg) translate(-5px, 6px);
    }
    span:nth-child(2) {
      opacity: 0;
    }
    span:nth-child(3) {
      transform: rotate(45deg) translate(-5px, -6px);
    }
  `}

  @media (max-width: 768px) {
    display: flex;
    margin-right: 25px; /* Pushes hamburger to the far right */
    margin-left: auto; /* Pushes hamburger to the far right */
  }
`;

// --- React Component ---

function Header({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [genre, setGenre] = useState('');
  const [country, setCountry] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Helper to call onSearch with current filters
  const triggerSearch = ({ query = searchTerm, selectedGenre = genre, selectedCountry = country }) => {
    onSearch({ query, genre: selectedGenre, country: selectedCountry });
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchTerm(query);
    triggerSearch({ query });
  };

  const handleGenreChange = (e) => {
    const selectedGenre = e.target.value;
    setGenre(selectedGenre);
    triggerSearch({ selectedGenre });
  };

  const handleCountryChange = (e) => {
    const selectedCountry = e.target.value;
    setCountry(selectedCountry);
    triggerSearch({ selectedCountry });
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <Nav>
      <NavLeft>
        <A href="/" aria-label="Netflix Home">
          <Logo>Netflix</Logo>
        </A>
      </NavLeft>

      <FilterContainer isOpen={isMenuOpen}>
        <SearchInput
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={handleSearch}
          aria-label="Search movies"
        />
        <Select value={genre} onChange={handleGenreChange} aria-label="Select genre">
          <option value="">All Genres</option>
          {Object.keys(genres).map((genreName) => (
            <option key={genreName} value={genres[genreName]}>
              {genreName}
            </option>
          ))}
        </Select>
        <Select value={country} onChange={handleCountryChange} aria-label="Select country">
          <option value="">All Countries</option>
          {countries.map((countryCode) => (
            <option key={countryCode} value={countryCode}>
              {countryCode}
            </option>
          ))}
        </Select>
      </FilterContainer>

      <NavRight>
        <Hamburger onClick={toggleMenu} isOpen={isMenuOpen} aria-label="Toggle menu" aria-expanded={isMenuOpen}>
          <span></span>
          <span></span>
          <span></span>
        </Hamburger>
      </NavRight>
    </Nav>
  );
}

export default Header;