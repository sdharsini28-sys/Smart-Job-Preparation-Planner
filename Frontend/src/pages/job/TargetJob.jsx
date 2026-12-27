
import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

import PageHeader from "../../components/PageHeader";

const STORAGE_KEY = "smartJobPlannerTargetRole";

function TargetJob() {
  const navigate = useNavigate();

  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [selectedRole, setSelectedRole] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
    } catch {
      return null;
    }
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (selectedRole) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedRole));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [selectedRole]);

  const suggestedRoles = [
    "Java Developer",
    "Python Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Software Engineer",
    "Data Analyst",
    "Software Tester",
  ];

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = jobTitle.trim();

    if (!title) {
      setError("Please enter your target job role.");
      setSuccess("");
      return;
    }

    const role = {
      title,
      company: company.trim(),
    };

    setSelectedRole(role);
    setError("");
    setSuccess("Your target job role has been selected successfully.");
  };

  const handleClear = () => {
    setSelectedRole(null);
    setJobTitle("");
    setCompany("");
    setError("");
    setSuccess("");
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Choose Your Target Role"
        subtitle="Choose the career role you want to prepare for and build your learning journey around it."
      />

      <Card
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          mb: 3,
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Stack direction="row" spacing={1.5} alignItems="center" mb={3}>
            <Box
              sx={{
                width: 46,
                height: 46,
                display: "grid",
                placeItems: "center",
                bgcolor: "#eff6ff",
                color: "#3157c8",
                borderRadius: 2,
              }}
            >
              <WorkIcon />
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={750} color="#172554">
                Set Your Career Goal
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Enter the job role you want to prepare for.
              </Typography>
            </Box>
          </Stack>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              <TextField
                fullWidth
                label="Target Job Role"
                placeholder="Example: Java Developer"
                value={jobTitle}
                onChange={(event) => setJobTitle(event.target.value)}
                required
                helperText="Enter your desired job title."
              />

              <TextField
                fullWidth
                label="Target Company (Optional)"
                placeholder="Example: TCS, Infosys, Zoho"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />

              <Box>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  color="#334155"
                  mb={1}
                >
                  Suggested job roles
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {suggestedRoles.map((role) => (
                    <Chip
                      key={role}
                      label={role}
                      clickable
                      variant={jobTitle === role ? "filled" : "outlined"}
                      color={jobTitle === role ? "primary" : "default"}
                      onClick={() => {
                        setJobTitle(role);
                        setError("");
                        setSuccess("");
                      }}
                    />
                  ))}
                </Box>
              </Box>

              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<CheckCircleIcon />}
                sx={{
                  alignSelf: { xs: "stretch", sm: "flex-start" },
                  px: 3,
                  textTransform: "none",
                  fontWeight: 700,
                  boxShadow: "none",
                }}
              >
                Save Target Role
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      
{selectedRole && (
  <Card
    elevation={0}
    sx={{
      border: "1px solid #bfdbfe",
      borderRadius: 3,
      bgcolor: "#eff6ff",
    }}
  >
    <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          gap: 2.5,
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <CheckCircleIcon color="primary" />
            <Typography fontWeight={750} color="#172554">
              Your Selected Target Role
            </Typography>
          </Stack>

          <Typography variant="h6" fontWeight={750} sx={{ mt: 1 }}>
            {selectedRole.title}
          </Typography>

          {selectedRole.company && (
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Target Company: {selectedRole.company}
            </Typography>
          )}

          <Typography variant="caption" color="text.secondary">
            Saved in this browser only. It is not stored in the backend.
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            width: { xs: "100%", md: "auto" },
            flexShrink: 0,
          }}
        >
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate("/assessment")}
            sx={{
              minHeight: 42,
              px: 2.5,
              py: 1,
              whiteSpace: "nowrap",
              textTransform: "none",
              fontWeight: 650,
              boxShadow: "none",
            }}
          >
            Continue to Assessment
          </Button>

          <Button
            variant="outlined"
            color="inherit"
            onClick={handleClear}
            sx={{
              minHeight: 42,
              px: 2.5,
              py: 1,
              textTransform: "none",
            }}
          >
            Clear
          </Button>
        </Stack>
      </Box>
    </CardContent>
  </Card>
)}

    </Box>
  );
}

export default TargetJob;
