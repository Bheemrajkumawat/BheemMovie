import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  Alert,
  Avatar,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { colors } from "../../theme/colors";
import { gradientButtonSx } from "../../theme/Styles";
import { getMeApi, getStoredUser, updateProfileApi } from "../../api/auth.api";

const Profile = () => {
  const cached = getStoredUser();

  const [form, setForm] = useState({
    name: cached?.name || "",
    email: cached?.email || "",
    phone: cached?.phone || "",
  });
  const [loading, setLoading] = useState(!cached);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getMeApi()
      .then((user) => {
        if (!active || !user) return;
        setForm({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
        });
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load profile");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange =
    (key: "name" | "phone") => (e: React.ChangeEvent<HTMLInputElement>) => {
      setMessage(null);
      setError(null);
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (saving) return;

    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const updated = await updateProfileApi({
        name: form.name.trim(),
        phone: form.phone.trim(),
      });
      setForm({
        name: updated.name || "",
        email: updated.email || form.email,
        phone: updated.phone || "",
      });
      setMessage("Profile updated successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container
        maxWidth="sm"
        sx={{ py: 8, display: "flex", justifyContent: "center" }}
      >
        <CircularProgress />
      </Container>
    );
  }

  const avatarLetter = (form.name || "U").charAt(0).toUpperCase();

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
        <form onSubmit={handleSubmit}>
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
                {avatarLetter}
              </Avatar>
              <div>
                <Typography variant="h4" component="h1">
                  {form.name || "User"}
                </Typography>
                <Typography sx={{ color: colors.textSecondary }}>
                  {form.email}
                </Typography>
              </div>
            </Stack>

            {error && <Alert severity="error">{error}</Alert>}
            {message && <Alert severity="success">{message}</Alert>}

            <TextField
              label="Full name"
              required
              value={form.name}
              onChange={handleChange("name")}
            />
            <TextField label="Email" type="email" value={form.email} disabled />
            <TextField
              label="Phone"
              value={form.phone}
              onChange={handleChange("phone")}
            />
            <Button
              type="submit"
              size="large"
              variant="contained"
              disabled={saving}
              sx={gradientButtonSx}
            >
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default Profile;
