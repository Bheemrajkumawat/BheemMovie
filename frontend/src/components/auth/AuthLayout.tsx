import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Paper, Stack, Typography } from "@mui/material";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import { colors } from "../../theme/colors";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

const AuthLayout = ({ title, subtitle, children, footer }: AuthLayoutProps) => (
  <Box
    sx={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      p: 2,
      bgcolor: colors.bg,
      backgroundImage: `radial-gradient(circle at 20% 10%, ${colors.glow}, transparent 45%)`,
    }}
  >
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 420,
        p: 4,
        border: `1px solid ${colors.border}`,
        backgroundImage: "none",
        animation: "fadeUp 0.6s ease both",
      }}
    >
      <Stack
        component={RouterLink}
        to="/"
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
          textDecoration: "none",
          color: "inherit",
          mb: 3,
        }}
      >
        <LocalMoviesIcon sx={{ color: colors.primary }} />
        <Typography variant="h5">CineBook</Typography>
      </Stack>
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
      <Typography sx={{ color: colors.textSecondary, mt: 0.5, mb: 3 }}>
        {subtitle}
      </Typography>
      {children}
      <Typography
        variant="body2"
        sx={{ color: colors.textSecondary, mt: 3, textAlign: "center" }}
      >
        {footer}
      </Typography>
    </Paper>
  </Box>
);

export default AuthLayout;
