import { useEffect, useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Box, Container, Link, Stack, Typography } from "@mui/material";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import { colors } from "../../theme/colors";
import { isLoggedIn } from "../../api/auth.api";

interface FooterLinkItem {
  label: string;
  to: string;
  requiresAuth?: boolean;
}
const footerLinks: FooterLinkItem[] = [
  { label: "Movies", to: "/movies" },
  { label: "My bookings", to: "/my-bookings", requiresAuth: true },
  { label: "Profile", to: "/profile", requiresAuth: true },
];

const Footer = () => {
  const { pathname } = useLocation();
  const [authenticated, setAuthenticated] = useState<boolean>(() =>
    isLoggedIn(),
  );

  useEffect(() => {
    setAuthenticated(isLoggedIn());
  }, [pathname]);

  const visibleLinks = footerLinks.filter(
    (link) => !link.requiresAuth || authenticated,
  );

  return (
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
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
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
            {visibleLinks.map((link) => (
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
};

export default Footer;
