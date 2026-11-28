import { Box } from '@mui/material';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Hero from '../../components/home/Hero';
import MovieGrid from '../../components/home/MovieGrid';
import { homeMovies } from '../../data/homeMovies';

const Home = () => (
  <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
    <Navbar />
    <Hero />
    <MovieGrid movies={homeMovies} />
    <Footer />
  </Box>
);

export default Home;