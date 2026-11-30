import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { colors } from "../../theme/colors";
import { gradientButtonSx } from "../../theme/Styles";
import { isLoggedIn } from "../../api/auth.api";

const Ticket = () => (
  <Box
    sx={{
      position: "relative",
      display: "flex",
      width: "100%",
      maxWidth: 440,
      borderRadius: 3,
      bgcolor: colors.surface,
      border: `1px solid ${colors.border}`,
      animation: "float 6s ease-in-out infinite",
      boxShadow: `0 24px 60px ${colors.glow}`,
      "&::before, &::after": {
        content: '""',
        position: "absolute",
        right: 98,
        width: 24,
        height: 24,
        borderRadius: "50%",
        bgcolor: colors.bg,
      },
      "&::before": { top: -12 },
      "&::after": { bottom: -12 },
    }}
  >
    <Box sx={{ flex: 1, p: 3 }}>
      <Typography
        sx={{
          color: colors.accent,
          fontFamily: "var(--font-script)",
          fontSize: "1.5rem",
          lineHeight: 1,
        }}
      >
        Tonight, 9:30 PM
      </Typography>
      <Typography variant="h4" sx={{ mt: 0.5, mb: 2 }}>
        Midnight Express
      </Typography>
      <Typography variant="body2" sx={{ color: colors.textSecondary }}>
        Screen 2, Hall A
      </Typography>
    </Box>

    <Box
      sx={{
        width: 110,
        p: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        borderLeft: `2px dashed ${colors.border}`,
      }}
    >
      <Typography variant="caption" sx={{ color: colors.textSecondary }}>
        Seat
      </Typography>
      <Typography variant="h3" sx={{ color: colors.primary }}>
        F7
      </Typography>
    </Box>
  </Box>
);

const Hero = () => {
  const loggedIn = isLoggedIn();

  return (
    <Box
      sx={{
        bgcolor: colors.bg,
        backgroundImage: `radial-gradient(circle at 10% 0%, ${colors.glow}, transparent 45%)`,
        py: { xs: 6, md: 10 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -120,
          left: -120,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: colors.glow,
          filter: "blur(90px)",
          animation: "pulse 7s ease-in-out infinite",
        }}
      />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 6, md: 8 }}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Box sx={{ maxWidth: 560 }}>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontSize: { xs: "2.5rem", md: "3.75rem" },
                lineHeight: 1.1,
                background: colors.gradientText,
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "gradientShift 8s linear infinite",
              }}
            >
              Your seat is waiting.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: colors.textSecondary,
                mt: 2.5,
                mb: 4,
                fontSize: "1.1rem",
              }}
            >
              Browse what is playing near you, pick the exact seat, and get your
              ticket in a few taps.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button
                component={RouterLink}
                to="/movies"
                variant="contained"
                size="large"
                sx={gradientButtonSx}
              >
                Browse movies
              </Button>
              {loggedIn && (
                <Button
                  component={RouterLink}
                  to="/my-bookings"
                  variant="outlined"
                  size="large"
                  sx={{ color: colors.textPrimary, borderColor: colors.border }}
                >
                  My bookings
                </Button>
              )}
            </Stack>
          </Box>

          <Ticket />
        </Stack>
      </Container>
    </Box>
  );
};

export default Hero;
