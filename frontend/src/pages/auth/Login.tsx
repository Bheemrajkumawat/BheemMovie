import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Alert, Button, Link, Snackbar, Stack, TextField } from "@mui/material";
import AuthLayout from "../../components/auth/AuthLayout";
import { gradientButtonSx } from "../../theme/Styles";
import { loginApi } from "../../api/auth.api";

const Login = () => {
  const navigate = useNavigate();
  const timerRef = useRef<number | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError(null);
    try {
      const res = await loginApi({ email, password });
      const role = res.data?.user?.role;

      setToast({
        open: true,
        message: res.message || "Login successful",
        severity: "success",
      });

      timerRef.current = window.setTimeout(() => {
        navigate(role === "admin" ? "/admin" : "/", { replace: true });
      }, 800);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
      setToast({
        open: true,
        message,
        severity: "error",
      });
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

      <Snackbar
        open={toast.open}
        autoHideDuration={2500}
        onClose={(_, reason) => {
          if (reason === "clickaway") return;
          setToast((prev) => ({ ...prev, open: false }));
        }}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </AuthLayout>
  );
};

export default Login;
