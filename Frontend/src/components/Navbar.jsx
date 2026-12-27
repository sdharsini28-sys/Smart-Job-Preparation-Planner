
import {
  AppBar,
  Toolbar,
  Avatar,
  Box,
  Button,
  Typography,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function getInitials(name) {
  if (!name || typeof name !== "string") return "S";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const userName = user?.fullName || "Student";
  const userInitials = getInitials(userName);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        color: "#1e293b",
        borderBottom: "1px solid #e2e8f0",
        zIndex: 1201,
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 60, sm: 64 },
          justifyContent: "space-between",
          gap: 2,
          px: { xs: 2, sm: 3 },
        }}
      >
        <Typography
          component="div"
          variant="h6"
          fontWeight={800}
          sx={{
            color: "#1d4ed8",
            fontSize: { xs: "1rem", sm: "1.125rem" },
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          Smart Job Planner
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5 },
            minWidth: 0,
          }}
        >
          <Avatar
            aria-label={`${userName} profile`}
            sx={{
              width: 36,
              height: 36,
              bgcolor: "#1d4ed8",
              fontSize: "0.875rem",
              fontWeight: 700,
            }}
          >
            {userInitials}
          </Avatar>

          <Typography
            variant="body2"
            fontWeight={600}
            sx={{
              display: { xs: "none", sm: "block" },
              color: "#334155",
              whiteSpace: "nowrap",
            }}
          >
            {userName}
          </Typography>

          <Button
            color="inherit"
            onClick={handleLogout}
            sx={{
              minWidth: "auto",
              ml: { xs: 0, sm: 1 },
              px: { xs: 1, sm: 1.5 },
              color: "#334155",
              border: "1px solid #cbd5e1",
              borderRadius: 2,
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
              fontWeight: 600,
              textTransform: "none",
              "&:hover": {
                bgcolor: "#f1f5f9",
                borderColor: "#94a3b8",
              },
            }}
          >
            Log out
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
