import { useState } from "react";
import type { FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Button, Link, Stack, TextField } from "@mui/material";
import AuthLayout from "../../components/auth/AuthLayout";
import { gradientButtonSx } from "../../theme/Styles";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: yahan login API call aayegi
    navigate("/");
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
          <TextField
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            size="large"
            variant="contained"
            sx={gradientButtonSx}
          >
            Log in
          </Button>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default Login;
