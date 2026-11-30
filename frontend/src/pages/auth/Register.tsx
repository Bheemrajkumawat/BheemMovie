import { useState } from "react";
import type { FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Alert, Button, Link, Stack, TextField } from "@mui/material";
import AuthLayout from "../../components/auth/AuthLayout";
import { gradientButtonSx } from "../../theme/Styles";
import { registerApi } from "../../api/auth.api";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const mismatch = form.confirm.length > 0 && form.password !== form.confirm;

  const handleChange =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setError(null);
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (mismatch || loading) return;

    setLoading(true);
    setError(null);
    try {
      await registerApi({
        name: form.name,
        email: form.email,
        password: form.password,
        confirmPassword: form.confirm,
      });
      navigate("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Sign up and book your first movie."
      footer={
        <>
          Already have an account?{" "}
          <Link component={RouterLink} to="/login">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <Stack spacing={2.5}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Full name"
            required
            value={form.name}
            onChange={handleChange("name")}
          />
          <TextField
            label="Email"
            type="email"
            required
            value={form.email}
            onChange={handleChange("email")}
          />
          <TextField
            label="Password"
            type="password"
            required
            value={form.password}
            onChange={handleChange("password")}
          />
          <TextField
            label="Confirm password"
            type="password"
            required
            value={form.confirm}
            onChange={handleChange("confirm")}
            error={mismatch}
            helperText={mismatch ? "Passwords do not match" : " "}
          />
          <Button
            type="submit"
            size="large"
            variant="contained"
            disabled={loading || mismatch}
            sx={gradientButtonSx}
          >
            {loading ? "Signing up..." : "Sign up"}
          </Button>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default Register;
