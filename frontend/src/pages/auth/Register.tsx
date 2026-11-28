import { useState } from "react";
import type { FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Button, Link, Stack, TextField } from "@mui/material";
import AuthLayout from "../../components/auth/AuthLayout";
import { gradientButtonSx } from "../../theme/Styles";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const mismatch = form.confirm.length > 0 && form.password !== form.confirm;

  const handleChange =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mismatch) return;
    // TODO: yahan register API call aayegi
    navigate("/login");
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
            sx={gradientButtonSx}
          >
            Sign up
          </Button>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default Register;
