
import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Link,
  TextField,
  Typography,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (!name.trim()) {
      setError("Enter your full name to continue.");
      return;
    }

    if (!email.trim()) {
      setError("Enter your email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await register({
        fullName: name.trim(),
        email: email.trim(),
        password,
      });

      // Registration returns a JWT token, so the user is logged in.
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 460,
        border: "1px solid #e2e8f0",
        borderRadius: 4,
        boxShadow: "0 12px 32px rgba(15, 35, 65, 0.06)",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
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
          Create your account
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1, mb: 2.5, lineHeight: 1.6 }}
        >
          Organize your preparation, build relevant skills, and work toward
          your next software development role.
        </Typography>

        {error && (
          <Alert severity="error" role="alert" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleRegister}
          aria-busy={isSubmitting}
        >
          <TextField
            fullWidth
            label="Full name"
            name="fullName"
            autoComplete="name"
            margin="normal"
            required
            value={name}
            disabled={isSubmitting}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
          />

          <TextField
            fullWidth
            label="Email address"
            type="email"
            name="email"
            autoComplete="email"
            margin="normal"
            required
            value={email}
            disabled={isSubmitting}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            name="password"
            autoComplete="new-password"
            margin="normal"
            required
            inputProps={{ minLength: 8 }}
            value={password}
            disabled={isSubmitting}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": { boxShadow: "none" },
            }}
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </Button>
        </Box>

        <Typography
          variant="body2"
          textAlign="center"
          color="text.secondary"
          sx={{ mt: 3 }}
        >
          Already have an account?{" "}
          <Link
            component="button"
            type="button"
            onClick={() => navigate("/login")}
            sx={{ fontWeight: 700, textDecoration: "none" }}
          >
            Login
          </Link>
        </Typography>
      </CardContent>
    </Card>
  );
}

export default Register;
