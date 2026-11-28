import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Button,
  ButtonBase,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { bookedSeats, shows } from "../../data/shows";
import { colors } from "../../theme/colors";
import { gradientButtonSx } from "../../theme/Styles";

const rows = ["A", "B", "C", "D", "E", "F"];
const cols = [1, 2, 3, 4, 5, 6, 7, 8];

const SeatBooking = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const show = shows.find((s) => s.id === showId) ?? shows[0];
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (seat: string) =>
    setSelected((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat],
    );

  const legend = [
    { label: "Available", color: colors.surfaceHigh },
    { label: "Selected", color: colors.primary },
    { label: "Booked", color: colors.seatBooked },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" component="h1">
        Choose your seats
      </Typography>
      <Typography sx={{ color: colors.textSecondary, mb: 5 }}>
        {show.time} · {show.hall} · ₹{show.price} per seat
      </Typography>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={5}
        sx={{ alignItems: "flex-start" }}
      >
        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflowX: "auto",
            animation: "fadeUp 0.6s ease both",
          }}
        >
          <Box
            sx={{
              height: 8,
              borderRadius: 8,
              mx: "auto",
              mb: 5,
              maxWidth: 420,
              background: colors.gradientPrimary,
              boxShadow: `0 12px 40px ${colors.glow}`,
            }}
          />
          <Stack spacing={1.5} sx={{ alignItems: "center", minWidth: 360 }}>
            {rows.map((row) => (
              <Stack key={row} direction="row" spacing={1}>
                {cols.map((col) => {
                  const seat = `${row}${col}`;
                  const booked = bookedSeats.includes(seat);
                  const active = selected.includes(seat);
                  return (
                    <ButtonBase
                      key={seat}
                      disabled={booked}
                      aria-label={`Seat ${seat}`}
                      onClick={() => toggle(seat)}
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "8px 8px 4px 4px",
                        fontSize: 12,
                        fontWeight: 700,
                        ml: col === 5 ? 3 : 0,
                        bgcolor: booked
                          ? colors.seatBooked
                          : active
                            ? colors.primary
                            : colors.surfaceHigh,
                        color: booked
                          ? colors.textSecondary
                          : colors.textPrimary,
                        transition: "transform 0.15s, background-color 0.2s",
                        "&:hover:not(:disabled)": { transform: "scale(1.15)" },
                      }}
                    >
                      {seat}
                    </ButtonBase>
                  );
                })}
              </Stack>
            ))}
          </Stack>
          <Stack
            direction="row"
            spacing={3}
            sx={{ justifyContent: "center", mt: 5 }}
          >
            {legend.map((l) => (
              <Stack
                key={l.label}
                direction="row"
                spacing={1}
                sx={{ alignItems: "center" }}
              >
                <Box
                  sx={{
                    width: 14,
                    height: 14,
                    borderRadius: 1,
                    bgcolor: l.color,
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: colors.textSecondary }}
                >
                  {l.label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            width: { xs: "100%", md: 300 },
            border: `1px solid ${colors.border}`,
            backgroundImage: "none",
          }}
        >
          <Typography variant="h5">Summary</Typography>
          <Typography
            sx={{ color: colors.textSecondary, my: 2, minHeight: 24 }}
          >
            {selected.length ? selected.join(", ") : "No seats selected yet"}
          </Typography>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", mb: 3 }}
          >
            <Typography>Total</Typography>
            <Typography sx={{ fontWeight: 800, color: colors.accent }}>
              ₹{selected.length * show.price}
            </Typography>
          </Stack>
          <Button
            fullWidth
            size="large"
            variant="contained"
            disabled={selected.length === 0}
            sx={gradientButtonSx}
            onClick={() => navigate("/my-bookings")}
          >
            Confirm booking
          </Button>
        </Paper>
      </Stack>
    </Container>
  );
};

export default SeatBooking;
