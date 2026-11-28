import { Box, Chip, Container, Stack, Typography } from "@mui/material";
import { colors } from "../../theme/colors";

// Dummy data. Baad me API se aayega.
const bookings = [
  {
    id: "b1",
    movie: "Orbit Zero",
    date: "30 Nov 2026",
    time: "9:30 PM",
    hall: "Screen 3",
    seats: "F7, F8",
    total: 600,
    status: "Upcoming",
  },
  {
    id: "b2",
    movie: "Midnight Express",
    date: "12 Nov 2026",
    time: "6:15 PM",
    hall: "Screen 1",
    seats: "C4",
    total: 260,
    status: "Watched",
  },
];

const MyBookings = () => (
  <Container maxWidth="md" sx={{ py: 6 }}>
    <Typography variant="h3" component="h1" sx={{ mb: 4 }}>
      My bookings
    </Typography>

    <Stack spacing={3}>
      {bookings.map((b, i) => (
        <Box
          key={b.id}
          sx={{
            display: "flex",
            bgcolor: colors.surface,
            border: `1px solid ${colors.border}`,
            borderRadius: 3,
            animation: "fadeUp 0.6s ease both",
            animationDelay: `${i * 100}ms`,
            transition: "transform 0.3s, box-shadow 0.3s",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: `0 16px 40px ${colors.glow}`,
            },
          }}
        >
          <Box sx={{ flex: 1, p: 3 }}>
            <Typography variant="h5">{b.movie}</Typography>
            <Typography sx={{ color: colors.textSecondary, mt: 0.5 }}>
              {b.date} · {b.time} · {b.hall}
            </Typography>
            <Chip
              size="small"
              label={b.status}
              sx={{
                mt: 2,
                fontWeight: 700,
                bgcolor:
                  b.status === "Upcoming" ? colors.success : colors.surfaceHigh,
                color:
                  b.status === "Upcoming" ? colors.bg : colors.textSecondary,
              }}
            />
          </Box>
          <Box
            sx={{
              width: 130,
              p: 2,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              borderLeft: `2px dashed ${colors.border}`,
            }}
          >
            <Typography variant="caption" sx={{ color: colors.textSecondary }}>
              Seats
            </Typography>
            <Typography variant="h6" sx={{ color: colors.primary }}>
              {b.seats}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: colors.accent, fontWeight: 700 }}
            >
              ₹{b.total}
            </Typography>
          </Box>
        </Box>
      ))}
    </Stack>
  </Container>
);

export default MyBookings;
