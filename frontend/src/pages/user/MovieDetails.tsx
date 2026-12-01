import { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { getMovieByIdApi } from "../../api/movies.api";
import type { Movie } from "../../types/movie.types";
import { colors } from "../../theme/colors";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setMovie(null);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    getMovieByIdApi(id)
      .then((found) => {
        if (active) setMovie(found);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load movie details",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <Container sx={{ py: 10, display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button component={RouterLink} to="/movies" variant="outlined">
          Back to movies
        </Button>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h4">Movie not found</Typography>
        <Button
          component={RouterLink}
          to="/movies"
          sx={{ mt: 3 }}
          variant="outlined"
        >
          Back to movies
        </Button>
      </Container>
    );
  }

  const poster = movie.poster
    ? `center / cover url(${movie.poster})`
    : colors.posterGradients[0];
  const shows = movie.shows ?? [];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={5}
        sx={{ animation: "fadeUp 0.6s ease both" }}
      >
        <Box
          sx={{
            width: { xs: "100%", md: 280 },
            maxWidth: 320,
            aspectRatio: "2 / 3",
            flexShrink: 0,
            borderRadius: 3,
            background: poster,
            border: `1px solid ${colors.border}`,
            boxShadow: `0 24px 60px ${colors.glow}`,
          }}
        />

        <Box>
          <Typography variant="h2" component="h1">
            {movie.title}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            sx={{ my: 2, alignItems: "center", flexWrap: "wrap", rowGap: 1 }}
          >
            <Chip
              icon={<StarIcon sx={{ color: `${colors.accent} !important` }} />}
              label={movie.rating.toFixed(1)}
            />
            <Chip label={movie.genre} />
            <Chip label={movie.duration} />
            <Chip label={movie.year} />
          </Stack>
          <Typography
            sx={{ color: colors.textSecondary, maxWidth: 560, lineHeight: 1.8 }}
          >
            {movie.description ||
              "A gripping story told in a way you have not seen before. Grab the best seats and watch it on the big screen."}
          </Typography>

          <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
            Pick a showtime
          </Typography>
          {shows.length === 0 ? (
            <Typography sx={{ color: colors.textSecondary }}>
              No showtimes available right now.
            </Typography>
          ) : (
            <Stack
              direction="row"
              spacing={2}
              sx={{ flexWrap: "wrap", rowGap: 2 }}
            >
              {shows.map((show) => (
                <Button
                  key={show.id}
                  variant="outlined"
                  onClick={() => navigate(`/booking/${show.id}`)}
                  sx={{
                    flexDirection: "column",
                    px: 3,
                    py: 1.5,
                    color: colors.textPrimary,
                    borderColor: colors.border,
                    "&:hover": {
                      borderColor: colors.primary,
                      bgcolor: colors.surface,
                    },
                  }}
                >
                  <Typography sx={{ fontWeight: 800 }}>{show.time}</Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: colors.textSecondary }}
                  >
                    {show.hall} · ₹{show.price}
                  </Typography>
                </Button>
              ))}
            </Stack>
          )}
        </Box>
      </Stack>
    </Container>
  );
};

export default MovieDetails;
