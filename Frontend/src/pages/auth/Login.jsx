
import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Paper,
  Alert,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import WorkIcon from "@mui/icons-material/Work";

import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      await login(email.trim(), password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 460,
        p: { xs: 2.5, sm: 4 },
        borderRadius: 4,
        border: "1px solid #e2e8f0",
        boxShadow: "0 12px 32px rgba(15, 35, 65, 0.06)",
      }}
    >
      <Box sx={{ display: "flex", mb: 3 }}>
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 2.5,
            bgcolor: "#eff6ff",
            color: "#1d4ed8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <WorkIcon fontSize="medium" />
        </Box>
      </Box>

      <Typography
        component="p"
        variant="overline"
        sx={{
          color: "#1d4ed8",
          fontWeight: 700,
          letterSpacing: "0.08em",
        }}
      >
        Smart Job Preparation Planner
      </Typography>

      <Typography
        component="h2"
        variant="h5"
        sx={{
          mt: 0.5,
          color: "#172554",
          fontWeight: 800,
          letterSpacing: "-0.025em",
        }}
      >
        Welcome back
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mt: 1, mb: 2.5, lineHeight: 1.6 }}
      >
        Sign in to organize your job preparation and keep building the skills
        for your next opportunity.
      </Typography>

      {error && (
        <Alert severity="error" role="alert" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box
        component="form"
        onSubmit={handleLogin}
        aria-busy={isSubmitting}
      >
        <TextField
          fullWidth
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          margin="normal"
          required
          disabled={isSubmitting}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          fullWidth
          label="Password"
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          margin="normal"
          required
          disabled={isSubmitting}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  disabled={isSubmitting}
                >
                  {showPassword ? (
                    <VisibilityOffIcon />
                  ) : (
                    <VisibilityIcon />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={isSubmitting}
          sx={{
            mt: 3,
            py: 1.4,
            borderRadius: 2,
            fontWeight: 700,
            textTransform: "none",
          }}
        >
          {isSubmitting ? "Signing in..." : "Sign In"}
        </Button>
      </Box>

      <Typography
        variant="body2"
        textAlign="center"
        color="text.secondary"
        mt={3}
      >
        Don't have an account?{" "}
        <Box
          component={Link}
          to="/register"
          sx={{
            color: "primary.main",
            fontWeight: 700,
            textDecoration: "none",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          Create Account
        </Box>
      </Typography>
    </Paper>
  );
}

export default Login;
