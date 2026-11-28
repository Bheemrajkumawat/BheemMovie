import { colors } from "./colors";

// Main CTA buttons ke liye shared animated gradient style
export const gradientButtonSx = {
  background: colors.gradientPrimary,
  backgroundSize: "200% auto",
  animation: "gradientShift 6s linear infinite",
  boxShadow: `0 8px 24px ${colors.glow}`,
  color: colors.textPrimary,
  "&:disabled": {
    background: colors.surfaceHigh,
    boxShadow: "none",
    animation: "none",
    color: colors.textSecondary,
  },
} as const;

export const movieGridSx = {
  display: "grid",
  gap: 3,
  gridTemplateColumns: {
    xs: "repeat(2, 1fr)",
    sm: "repeat(3, 1fr)",
    md: "repeat(4, 1fr)",
    lg: "repeat(5, 1fr)",
  },
} as const;
