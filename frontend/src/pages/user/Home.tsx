import Hero from "../../components/home/Hero";
import MovieGrid from "../../components/home/MovieGrid";
import { homeMovies } from "../../data/homeMovies";

// Navbar/Footer ab UserLayout se aate hain
const Home = () => (
  <>
    <Hero />
    <MovieGrid movies={homeMovies} />
  </>
);

export default Home;
