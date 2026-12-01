import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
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
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { colors } from "../../theme/colors";
import { gradientButtonSx } from "../../theme/Styles";
import { getMeApi, getStoredUser, updateProfileApi } from "../../api/auth.api";

const API_ORIGIN =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(
    /\/api\/?$/,
    "",
  ) || "http://localhost:5000";

function resolveAvatarSrc(avatar?: string): string | undefined {
  if (!avatar) return undefined;
  if (
    avatar.startsWith("http://") ||
    avatar.startsWith("https://") ||
    avatar.startsWith("blob:")
  ) {
    return avatar;
  }
  return `${API_ORIGIN}${avatar.startsWith("/") ? "" : "/"}${avatar}`;
}

const Profile = () => {
  const cached = getStoredUser();

  const [form, setForm] = useState({
    name: cached?.name || "",
    email: cached?.email || "",
    phone: cached?.phone || "",
    avatar: cached?.avatar || "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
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
          avatar: user.avatar || "",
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

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleEditToggle = () => {
    setMessage(null);
    setError(null);

    if (isEditing) {
      const latest = getStoredUser();
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      setAvatarFile(null);
      if (latest) {
        setForm({
          name: latest.name || "",
          email: latest.email || form.email,
          phone: latest.phone || "",
          avatar: latest.avatar || "",
        });
      }
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleChange =
    (key: "name" | "phone") => (e: ChangeEvent<HTMLInputElement>) => {
      setMessage(null);
      setError(null);
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isEditing) return;
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const objectUrl = URL.createObjectURL(file);

    setMessage(null);
    setError(null);
    setAvatarFile(file);
    setPreviewUrl(objectUrl);
    e.target.value = "";
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isEditing || saving) return;

    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const updated = await updateProfileApi({
        name: form.name.trim(),
        phone: form.phone.trim(),
        avatarFile,
      });

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      setAvatarFile(null);

      setForm({
        name: updated.name || "",
        email: updated.email || form.email,
        phone: updated.phone || "",
        avatar: updated.avatar || "",
      });
      setIsEditing(false);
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

  const avatarSrc = resolveAvatarSrc(previewUrl || form.avatar);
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
            <Stack
              direction="row"
              spacing={2}
              sx={{
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Avatar
                  src={avatarSrc}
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
                  {isEditing && (
                    <Button
                      component="label"
                      type="button"
                      size="small"
                      startIcon={<PhotoCameraIcon />}
                      sx={{ mt: 1, px: 0 }}
                    >
                      Change photo
                      <input
                        hidden
                        accept="image/*"
                        type="file"
                        onChange={handleFileChange}
                      />
                    </Button>
                  )}
                </div>
              </Stack>

              <Button
                type="button"
                variant="outlined"
                size="small"
                startIcon={isEditing ? <CloseIcon /> : <EditIcon />}
                onClick={handleEditToggle}
                disabled={saving}
              >
                {isEditing ? "Cancel" : "Edit"}
              </Button>
            </Stack>

            {error && <Alert severity="error">{error}</Alert>}
            {message && <Alert severity="success">{message}</Alert>}

            <TextField
              label="Full name"
              required
              disabled={!isEditing || saving}
              value={form.name}
              onChange={handleChange("name")}
            />
            <TextField label="Email" type="email" value={form.email} disabled />
            <TextField
              label="Phone"
              disabled={!isEditing || saving}
              value={form.phone}
              onChange={handleChange("phone")}
            />

            {isEditing && (
              <Button
                type="submit"
                size="large"
                variant="contained"
                disabled={saving}
                sx={gradientButtonSx}
              >
                {saving ? "Saving..." : "Save changes"}
              </Button>
            )}
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default Profile;
