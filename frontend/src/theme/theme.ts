import { createTheme } from "@mui/material/styles";
import { colors } from "./colors";

// Font families index.css ke CSS variables se aate hain
export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: colors.primary, dark: colors.primaryDark },
    secondary: { main: colors.accent },
    background: { default: colors.bg, paper: colors.surface },
    text: { primary: colors.textPrimary, secondary: colors.textSecondary },
    divider: colors.border,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "var(--font-body)",
    h1: { fontFamily: "var(--font-display)" },
    h2: { fontFamily: "var(--font-display)" },
    h3: { fontFamily: "var(--font-display)" },
    h4: { fontFamily: "var(--font-display)" },
    h5: { fontFamily: "var(--font-display)" },
    h6: { fontFamily: "var(--font-display)" },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          transition: "transform 0.2s",
          "&:hover": { transform: "translateY(-2px)" },
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollbarWidth: "thin",
          scrollbarColor: `${colors.surfaceHigh} ${colors.bg}`,
        },
        "*::-webkit-scrollbar": { width: 10, height: 10 },
        "*::-webkit-scrollbar-track": { background: colors.bg },
        "*::-webkit-scrollbar-thumb": {
          background: colors.surfaceHigh,
          borderRadius: 8,
          border: `2px solid ${colors.bg}`,
        },
        "*::-webkit-scrollbar-thumb:hover": { background: colors.primary },
      },
    },
  },
});
