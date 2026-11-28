import { createTheme } from "@mui/material/styles";
import { colors } from "./colors";

const headingFont = "'DM Serif Display', Georgia, serif";
const bodyFont = "'Manrope', 'Segoe UI', sans-serif";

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
    fontFamily: bodyFont,
    h1: { fontFamily: headingFont },
    h2: { fontFamily: headingFont },
    h3: { fontFamily: headingFont },
    h4: { fontFamily: headingFont },
    h5: { fontFamily: headingFont },
    h6: { fontFamily: headingFont },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
  MuiCssBaseline: {
    styleOverrides: {
      // Firefox
      html: {
        scrollbarWidth: 'thin',
        scrollbarColor: `${colors.surfaceHigh} ${colors.bg}`,
      },
      // Chrome, Edge, Safari
      '*::-webkit-scrollbar': {
        width: 10,
        height: 10,
      },
      '*::-webkit-scrollbar-track': {
        background: colors.bg,
      },
      '*::-webkit-scrollbar-thumb': {
        background: colors.surfaceHigh,
        borderRadius: 8,
        border: `2px solid ${colors.bg}`,
      },
      '*::-webkit-scrollbar-thumb:hover': {
        background: colors.primary,
      },
    },
  },
},
});

