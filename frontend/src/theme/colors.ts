// Saare colors yahin se aayenge. Color change karna ho to sirf is file me karo.
export const colors = {
  bg: "#14112B",
  surface: "#1E1A3C",
  surfaceHigh: "#2A2552",
  primary: "#E8465A",
  primaryDark: "#C5303F",
  accent: "#F5B544",
  success: "#2EC4B6",
  textPrimary: "#F4F1FA",
  textSecondary: "#A9A3C7",
  border: "rgba(244, 241, 250, 0.12)",
  overlay: "rgba(20, 17, 43, 0.72)",
  glow: "rgba(232, 70, 90, 0.28)",
  seatBooked: "#3A3566",
  // Animated gradients (pehla aur aakhri color same rakho, tabhi loop smooth chalta hai)
  gradientPrimary: "linear-gradient(90deg, #E8465A, #8338EC, #E8465A)",
  gradientText: "linear-gradient(90deg, #F4F1FA, #F5B544, #E8465A, #F4F1FA)",
  posterGradients: [
    "linear-gradient(160deg, #E8465A 0%, #5B2A86 100%)",
    "linear-gradient(160deg, #F5B544 0%, #C5303F 100%)",
    "linear-gradient(160deg, #3A86FF 0%, #2A2552 100%)",
    "linear-gradient(160deg, #2EC4B6 0%, #1E1A3C 100%)",
    "linear-gradient(160deg, #8338EC 0%, #E8465A 100%)",
  ],
} as const;
