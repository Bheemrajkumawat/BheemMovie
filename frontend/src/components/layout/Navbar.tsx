import { useState } from "react";
import type { MouseEvent } from "react";
import {
  Link as RouterLink,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import { colors } from "../../theme/colors";
import { isLoggedIn, logoutLocal } from "../../api/auth.api";

const baseLinks = [
  { label: "Home", to: "/", authOnly: false },
  { label: "Movies", to: "/movies", authOnly: false },
  { label: "My bookings", to: "/my-bookings", authOnly: true },
];

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const loggedIn = isLoggedIn();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const visibleLinks = baseLinks.filter((link) => !link.authOnly || loggedIn);

  const openMenu = (e: MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  const handleLogout = () => {
    closeMenu();
    logoutLocal();
    navigate("/login", { replace: true });
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: colors.overlay,
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${colors.border}`,
        backgroundImage: "none",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
              mr: 3,
            }}
          >
            <LocalMoviesIcon sx={{ color: colors.primary }} />
            <Typography variant="h5" component="span">
              CineBook
            </Typography>
          </Box>

          {/* Desktop links */}
          <Box
            sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, flexGrow: 1 }}
          >
            {visibleLinks.map((link) => (
              <Button
                key={link.to}
                component={NavLink}
                to={link.to}
                end={link.to === "/"}
                sx={{
                  color: colors.textSecondary,
                  "&.active": {
                    color: colors.textPrimary,
                    bgcolor: colors.surfaceHigh,
                  },
                  "&:hover": { color: colors.textPrimary },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          {/* Desktop auth actions */}
          {!isAuthPage && (
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
              {loggedIn ? (
                <Button
                  onClick={handleLogout}
                  variant="outlined"
                  color="inherit"
                  sx={{ borderColor: colors.border, color: colors.textPrimary }}
                >
                  Logout
                </Button>
              ) : (
                <>
                  <Button
                    component={RouterLink}
                    to="/login"
                    sx={{ color: colors.textPrimary }}
                  >
                    Log in
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    color="primary"
                  >
                    Sign up
                  </Button>
                </>
              )}
            </Box>
          )}

          {/* Mobile menu */}
          <Box sx={{ display: { xs: "flex", md: "none" }, ml: "auto" }}>
            <IconButton
              aria-label="Open menu"
              onClick={openMenu}
              sx={{ color: colors.textPrimary }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={closeMenu}
            >
              {visibleLinks.map((link) => (
                <MenuItem
                  key={link.to}
                  component={RouterLink}
                  to={link.to}
                  onClick={closeMenu}
                >
                  {link.label}
                </MenuItem>
              ))}
              {!isAuthPage &&
                (loggedIn ? (
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                ) : (
                  [
                    <MenuItem
                      key="/login"
                      component={RouterLink}
                      to="/login"
                      onClick={closeMenu}
                    >
                      Log in
                    </MenuItem>,
                    <MenuItem
                      key="/register"
                      component={RouterLink}
                      to="/register"
                      onClick={closeMenu}
                    >
                      Sign up
                    </MenuItem>,
                  ]
                ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
