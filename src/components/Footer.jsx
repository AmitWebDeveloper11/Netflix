import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: #000;
  color: #999;
  padding: 20px;
  text-align: center;
  border-top: 1px solid #333;
  margin-top: 20px;
`;

const AboutSection = styled.div`
  margin-bottom: 15px;
`;

const AboutTitle = styled.h3`
  color: #e50914;
  font-size: 1.2rem;
  margin-bottom: 10px;
`;

const AboutText = styled.p`
  font-size: 0.9rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.5;
`;

const Credit = styled.p`
  font-size: 0.9rem;
  color: #fff;
  a {
    color: #e50914;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

function Footer() {
  return (
    <FooterContainer>
      <AboutSection>
        <AboutTitle>About This Website</AboutTitle>
        <AboutText>
          This is a simple movie search app inspired by Netflix, built using React and the TMDB API.
          Search for your favorite movies and explore popular titles with a sleek, user-friendly interface.
        </AboutText>
      </AboutSection>
      <Credit>
        Designed by <a href="https://github.com/amitpandey" target="_blank" rel="noopener noreferrer">Amit Pandey</a>
      </Credit>
    </FooterContainer>
  );
}

export default Footer;