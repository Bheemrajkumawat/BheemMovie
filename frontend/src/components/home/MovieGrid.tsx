import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Box, Container, Tab, Tabs, Typography } from "@mui/material";
import MovieCard from "../movie/MovieCard";
import { colors } from "../../theme/colors";
import type { HomeMovie } from "../../data/homeMovies";

type Status = HomeMovie["status"];

interface MovieGridProps {
  movies: HomeMovie[];
}

const MovieGrid = ({ movies }: MovieGridProps) => {
  const [status, setStatus] = useState<Status>("now-showing");

  const handleChange = (_: SyntheticEvent, value: Status) => setStatus(value);
  const visible = movies.filter((m) => m.status === status);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
        Movies
      </Typography>

      <Tabs
        value={status}
        onChange={handleChange}
        textColor="inherit"
        sx={{
          borderBottom: `1px solid ${colors.border}`,
          mb: 4,
          "& .MuiTabs-indicator": { backgroundColor: colors.primary },
        }}
      >
        <Tab value="now-showing" label="Now showing" />
        <Tab value="coming-soon" label="Coming soon" />
      </Tabs>

      {visible.length === 0 ? (
        <Typography sx={{ color: colors.textSecondary }}>
          No movies here yet. Check back soon.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(4, 1fr)",
              lg: "repeat(5, 1fr)",
            },
          }}
        >
          {visible.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </Box>
      )}
    </Container>
  );
};

export default MovieGrid;
