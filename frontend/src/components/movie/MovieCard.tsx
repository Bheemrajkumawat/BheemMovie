import { Link as RouterLink } from "react-router-dom";
import { Box, Card, CardActionArea, Typography } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { colors } from "../../theme/colors";
import type { Movie } from "../../types/movie.types";
import { isLoggedIn } from "../../api/auth.api";

interface MovieCardProps {
  movie: Movie;
  index: number;
}

const MovieCard = ({ movie, index }: MovieCardProps) => {
  const loggedIn = isLoggedIn();
  const fallback =
    colors.posterGradients[index % colors.posterGradients.length];
  const ratingValue = typeof movie.rating === "number" ? movie.rating : 0;

  return (
    <Card
      sx={{
        bgcolor: colors.surface,
        border: `1px solid ${colors.border}`,
        backgroundImage: "none",
        animation: "fadeUp 0.6s ease both",
        animationDelay: `${index * 80}ms`,
        opacity: loggedIn ? 1 : 0.65,
        transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
        "&:hover": loggedIn
          ? {
              transform: "translateY(-8px)",
              boxShadow: `0 18px 40px ${colors.glow}`,
              borderColor: colors.primary,
            }
          : {},
      }}
    >
      <CardActionArea
        disabled={!loggedIn}
        component={loggedIn ? RouterLink : "div"}
        to={loggedIn ? `/movies/${movie.id}` : undefined}
        sx={{ cursor: loggedIn ? "pointer" : "not-allowed" }}
      >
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
              {ratingValue.toFixed(1)}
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
