import { useMemo, useState } from "react";
import {
  Box,
  Chip,
  Container,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MovieCard from "../../components/movie/MovieCard";
import { homeMovies } from "../../data/homeMovies";
import { colors } from "../../theme/colors";
import { movieGridSx } from "../../theme/Styles";

const genres = ["All", ...Array.from(new Set(homeMovies.map((m) => m.genre)))];

const Movies = () => {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");

  const list = useMemo(
    () =>
      homeMovies.filter(
        (m) =>
          (genre === "All" || m.genre === genre) &&
          m.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, genre],
  );

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography
        variant="h3"
        component="h1"
        sx={{ animation: "fadeUp 0.5s ease both" }}
      >
        All movies
      </Typography>

      <Stack spacing={2} sx={{ my: 4 }}>
        <TextField
          placeholder="Search by title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ maxWidth: 420 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: colors.textSecondary }} />
                </InputAdornment>
              ),
            },
          }}
        />
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1 }}>
          {genres.map((g) => (
            <Chip
              key={g}
              label={g}
              onClick={() => setGenre(g)}
              sx={{
                bgcolor: g === genre ? colors.primary : colors.surface,
                color: colors.textPrimary,
                border: `1px solid ${colors.border}`,
                fontWeight: 600,
                "&:hover": {
                  bgcolor:
                    g === genre ? colors.primaryDark : colors.surfaceHigh,
                },
              }}
            />
          ))}
        </Stack>
      </Stack>

      {list.length === 0 ? (
        <Typography sx={{ color: colors.textSecondary }}>
          No movie matches your search. Try another title or genre.
        </Typography>
      ) : (
        <Box key={`${genre}-${query}`} sx={movieGridSx}>
          {list.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </Box>
      )}
    </Container>
  );
};

export default Movies;
