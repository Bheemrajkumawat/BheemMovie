import { useState } from "react";
import {
  Avatar,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { colors } from "../../theme/colors";
import { gradientButtonSx } from "../../theme/Styles";

const Profile = () => {
  const [form, setForm] = useState({
    name: "Movie Fan",
    email: "fan@example.com",
    phone: "",
  });

  const handleChange =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper
        elevation={0}
        sx={{
          p: 4,
          border: `1px solid ${colors.border}`,
          backgroundImage: "none",
          animation: "fadeUp 0.6s ease both",
        }}
      >
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Avatar
              sx={{
                width: 72,
                height: 72,
                fontSize: 32,
                background: colors.gradientPrimary,
                color: colors.textPrimary,
              }}
            >
              {form.name.charAt(0).toUpperCase()}
            </Avatar>
            <div>
              <Typography variant="h4" component="h1">
                {form.name}
              </Typography>
              <Typography sx={{ color: colors.textSecondary }}>
                {form.email}
              </Typography>
            </div>
          </Stack>
          <TextField
            label="Full name"
            value={form.name}
            onChange={handleChange("name")}
          />
          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
          />
          <TextField
            label="Phone"
            value={form.phone}
            onChange={handleChange("phone")}
          />
          <Button size="large" variant="contained" sx={gradientButtonSx}>
            Save changes
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default Profile;
