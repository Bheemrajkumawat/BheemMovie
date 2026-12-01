import { useEffect, useState } from "react";
import { Alert, Box, CircularProgress } from "@mui/material";
import Hero from "../../components/home/Hero";
import MovieGrid from "../../components/home/MovieGrid";
import { getMoviesApi } from "../../api/movies.api";
import type { Movie } from "../../types/movie.types";

// Navbar/Footer ab UserLayout se aate hain
const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getMoviesApi()
      .then((list) => {
        if (active) setMovies(list);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load movies",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Hero />

      {loading ? (
        <Box sx={{ py: 8, display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Box sx={{ maxWidth: 900, mx: "auto", px: 2, py: 4 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      ) : (
        <MovieGrid movies={movies} />
      )}
    </>
  );
};

export default Home;
