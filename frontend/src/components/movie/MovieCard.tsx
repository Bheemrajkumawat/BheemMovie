import { Link as RouterLink } from "react-router-dom";
import { Box, Card, CardActionArea, Typography } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { colors } from "../../theme/colors";
import type { HomeMovie } from "../../data/homeMovies";

interface MovieCardProps {
  movie: HomeMovie;
  index: number;
}

const MovieCard = ({ movie, index }: MovieCardProps) => {
  const fallback =
    colors.posterGradients[index % colors.posterGradients.length];

  return (
    <Card
      sx={{
        bgcolor: colors.surface,
        border: `1px solid ${colors.border}`,
        backgroundImage: "none",
      }}
    >
      <CardActionArea component={RouterLink} to={`/movies/${movie.id}`}>
        <Box
          sx={{
            position: "relative",
            aspectRatio: "2 / 3",
            background: movie.poster
              ? `center / cover url(${movie.poster})`
              : fallback,
            display: "flex",
            alignItems: "flex-end",
            p: 2,
          }}
        >
          {!movie.poster && (
            <Typography
              variant="h5"
              sx={{ color: colors.textPrimary, lineHeight: 1.15 }}
            >
              {movie.title}
            </Typography>
          )}

          <Box
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              px: 1,
              py: 0.25,
              borderRadius: 2,
              bgcolor: colors.overlay,
              color: colors.accent,
            }}
          >
            <StarIcon sx={{ fontSize: 16 }} />
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {movie.rating.toFixed(1)}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ p: 1.5 }}>
          <Typography variant="subtitle1" noWrap sx={{ fontWeight: 700 }}>
            {movie.title}
          </Typography>
          <Typography variant="body2" sx={{ color: colors.textSecondary }}>
            {movie.genre} · {movie.duration}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  );
};

export default MovieCard;
