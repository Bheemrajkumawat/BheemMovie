import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Link, Stack, Typography } from "@mui/material";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import { colors } from "../../theme/colors";

const footerLinks = [
  { label: "Movies", to: "/movies" },
  { label: "My bookings", to: "/my-bookings" },
  { label: "Profile", to: "/profile" },
];

const Footer = () => (
  <Box
    component="footer"
    sx={{
      bgcolor: colors.surface,
      borderTop: `1px solid ${colors.border}`,
      mt: 8,
      py: 5,
    }}
  >
    <Container maxWidth="lg">
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={3}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
        }}
      >
        <Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <LocalMoviesIcon sx={{ color: colors.primary }} />
            <Typography variant="h6">CineBook</Typography>
          </Stack>
          <Typography
            variant="body2"
            sx={{ color: colors.textSecondary, mt: 1, maxWidth: 320 }}
          >
            Pick a movie, choose your seats, and book in under a minute.
          </Typography>
          <Typography
            sx={{
              fontFamily: "var(--font-script)",
              color: colors.accent,
              fontSize: "1.4rem",
              mt: 1,
            }}
          >
            फ़िल्म चुनो, सीट चुनो, बुक करो!
          </Typography>
        </Box>

        <Stack direction="row" spacing={3}>
          {footerLinks.map((link) => (
            <Link
              key={link.to}
              component={RouterLink}
              to={link.to}
              underline="hover"
              sx={{
                color: colors.textSecondary,
                "&:hover": { color: colors.accent },
              }}
            >
              {link.label}
            </Link>
          ))}
        </Stack>
      </Stack>

      <Typography
        variant="caption"
        sx={{ color: colors.textSecondary, display: "block", mt: 4 }}
      >
        © {new Date().getFullYear()} CineBook. All rights reserved.
      </Typography>
    </Container>
  </Box>
);

export default Footer;
