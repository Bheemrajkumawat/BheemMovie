import { useState } from "react";
import type { FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Alert, Button, Link, Stack, TextField } from "@mui/material";
import AuthLayout from "../../components/auth/AuthLayout";
import { gradientButtonSx } from "../../theme/Styles";
import { loginApi } from "../../api/auth.api";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError(null);
    try {
      const res = await loginApi({ email, password });
      const role = res.data?.user?.role;
      navigate(role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to see your bookings."
      footer={
        <>
          New here?{" "}
          <Link component={RouterLink} to="/register">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <Stack spacing={2.5}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setError(null);
              setEmail(e.target.value);
            }}
          />
          <TextField
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => {
              setError(null);
              setPassword(e.target.value);
            }}
          />
          <Button
            type="submit"
            size="large"
            variant="contained"
            disabled={loading}
            sx={gradientButtonSx}
          >
            {loading ? "Logging in..." : "Log in"}
          </Button>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default Login;
