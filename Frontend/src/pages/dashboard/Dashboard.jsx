
import { useEffect, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Typography,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import PersonIcon from "@mui/icons-material/Person";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import { useNavigate } from "react-router-dom";
import { getMyProfile } from "../../services/profileService";

const cardSx = {
  height: "100%",
  border: "1px solid #e2e8f0",
  borderRadius: 3,
  boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
};

function getInitials(name) {
  if (!name || typeof name !== "string") return "S";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function Dashboard() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await getMyProfile();

        if (active) {
          setProfile(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load your dashboard.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  if (isLoading) {
    return (
      <Box sx={{ maxWidth: 1440, mx: "auto" }}>
        <Typography variant="h5" fontWeight={700} color="#172554" mb={2}>
          Loading your dashboard...
        </Typography>
        <LinearProgress />
      </Box>
    );
  }

  if (error || !profile) {
    return (
      <Box sx={{ maxWidth: 1440, mx: "auto" }}>
        <Typography variant="h4" fontWeight={750} color="#172554" mb={2}>
          Dashboard
        </Typography>

        <Alert severity="error" sx={{ mb: 2 }}>
          {error || "Your profile could not be loaded."}
        </Alert>

        <Button
          variant="contained"
          onClick={() => navigate("/profile")}
          sx={{ textTransform: "none" }}
        >
          Open My Profile
        </Button>
      </Box>
    );
  }

  const fullName = profile.fullName || "Student";
  const targetRole = profile.targetRole || "";
  const college = profile.college || "";
  const degree = profile.degree || "";
  const specialization = profile.specialization || "";
  const experienceLevel = profile.experienceLevel || "";
  const graduationYear = profile.graduationYear || "";
  const bio = profile.bio || "";
  const resumeUrl = profile.resumeUrl || "";

  const profileFields = [
    college,
    degree,
    specialization,
    graduationYear,
    targetRole,
    experienceLevel,
    bio,
    resumeUrl,
  ];

  const completedProfileFields = profileFields.filter(
    (field) => field !== "" && field !== null && field !== undefined
  ).length;

  const profileCompletion = Math.round(
    (completedProfileFields / profileFields.length) * 100
  );

  const profileComplete = profileCompletion === 100;

  const stats = [
    {
      title: "Profile Completion",
      value: `${profileCompletion}%`,
      subtitle: `${completedProfileFields} of 8 profile fields completed`,
      icon: <PersonIcon />,
    },
    {
      title: "Graduation Year",
      value: graduationYear || "Not added",
      subtitle: "Your academic timeline",
      icon: <CalendarTodayIcon />,
    },
    {
      title: "Experience Level",
      value: experienceLevel || "Not added",
      subtitle: "Your current career stage",
      icon: <TrendingUpIcon />,
    },
    {
      title: "Target Role",
      value: targetRole || "Not set",
      subtitle: "Your career goal",
      icon: <WorkIcon />,
    },
  ];

  return (
    <Box sx={{ maxWidth: 1440, mx: "auto", minWidth: 0 }}>
      {/* Welcome Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              color: "#172554",
              fontSize: { xs: "1.7rem", sm: "2rem" },
              fontWeight: 750,
              letterSpacing: "-0.03em",
              overflowWrap: "anywhere",
            }}
          >
            Welcome, {fullName}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 0.75 }}>
            Keep building your skills and moving toward your career goals.
          </Typography>

          {targetRole && (
            <Chip
              label={`Career goal: ${targetRole}`}
              size="small"
              variant="outlined"
              color="primary"
              sx={{ mt: 1.5, maxWidth: "100%" }}
            />
          )}
        </Box>

        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={() => navigate("/profile")}
          sx={{
            flexShrink: 0,
            px: 2.25,
            py: 1.1,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 650,
            boxShadow: "none",
            "&:hover": { boxShadow: "none" },
          }}
        >
          View My Profile
        </Button>
      </Box>

      {/* Real Profile Statistics */}
      <Box
        component="section"
        aria-label="Student profile overview"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            xl: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {stats.map((stat) => (
          <Card key={stat.title} elevation={0} sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                  mb: 2,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  {stat.title}
                </Typography>

                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    bgcolor: "#f0f3fc",
                    color: "#4569d4",
                  }}
                >
                  {stat.icon}
                </Box>
              </Box>

              <Typography
                variant="h5"
                fontWeight={750}
                color="#172554"
                sx={{ overflowWrap: "anywhere" }}
              >
                {stat.value}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 0.75 }}
              >
                {stat.subtitle}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Profile Progress and Career Information */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.2fr) minmax(0, 0.8fr)",
          },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        <Card
          component="section"
          aria-labelledby="profile-progress-heading"
          elevation={0}
          sx={cardSx}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography
              id="profile-progress-heading"
              variant="h6"
              component="h2"
              fontWeight={700}
            >
              Profile Progress
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5, mb: 2.5 }}
            >
              Complete your profile to keep your career information up to date.
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <Typography variant="body2" fontWeight={650}>
                Profile completion
              </Typography>

              <Typography variant="body2" fontWeight={700} color="#3157c8">
                {profileCompletion}%
              </Typography>
            </Box>

            <LinearProgress
              variant="determinate"
              value={profileCompletion}
              sx={{
                height: 10,
                borderRadius: 5,
                bgcolor: "#e8edf5",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 5,
                  bgcolor: "#4569d4",
                },
              }}
            />

            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              {profileComplete
                ? "Your profile is complete."
                : `${8 - completedProfileFields} more fields can be completed.`}
            </Typography>

            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/profile")}
              sx={{ mt: 2.5, textTransform: "none" }}
            >
              {profileComplete ? "Review Profile" : "Complete Profile"}
            </Button>
          </CardContent>
        </Card>

        <Card
          component="section"
          aria-labelledby="career-heading"
          elevation={0}
          sx={cardSx}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography
              id="career-heading"
              variant="h6"
              component="h2"
              fontWeight={700}
            >
              Your Career Information
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5, mb: 2.5 }}
            >
              Your academic background and career direction.
            </Typography>

            <Box sx={{ display: "grid", gap: 2.25 }}>
              <InfoRow
                icon={<WorkIcon />}
                label="Target Role"
                value={targetRole}
              />

              <InfoRow
                icon={<SchoolIcon />}
                label="College"
                value={college}
              />

              <InfoRow
                icon={<SchoolIcon />}
                label="Education"
                value={[degree, specialization].filter(Boolean).join(" - ")}
              />

              <InfoRow
                icon={<CalendarTodayIcon />}
                label="Graduation Year"
                value={graduationYear}
              />
            </Box>

            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/profile")}
              sx={{ mt: 2.5, textTransform: "none" }}
            >
              Update Information
            </Button>
          </CardContent>
        </Card>
      </Box>

      {/* Student Information */}
      <Card
        component="section"
        aria-labelledby="student-heading"
        elevation={0}
        sx={{ ...cardSx, mb: 2.5 }}
      >
        <CardContent
          sx={{
            p: { xs: 2.25, sm: 3 },
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: 58,
              height: 58,
              bgcolor: "#e8edfc",
              color: "#3157c8",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {getInitials(fullName)}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              id="student-heading"
              variant="h6"
              component="h2"
              fontWeight={700}
            >
              {fullName}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {profile.email}
            </Typography>

            <Chip
              label={profile.role || "STUDENT"}
              size="small"
              color="success"
              variant="outlined"
              sx={{ mt: 1 }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Honest module status */}
      <Card
        component="section"
        aria-labelledby="next-step-heading"
        elevation={0}
        sx={{ ...cardSx, borderColor: "#d8e2fb", bgcolor: "#f7f9ff" }}
      >
        <CardContent
          sx={{
            p: { xs: 2.25, sm: 3 },
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", gap: 1.5, minWidth: 0 }}>
            <TrendingUpIcon
              sx={{ color: "#3157c8", mt: 0.25, flex: "0 0 auto" }}
            />

            <Box sx={{ minWidth: 0 }}>
              <Typography
                id="next-step-heading"
                variant="subtitle1"
                component="h2"
                fontWeight={700}
                color="#172554"
              >
                Continue Your Preparation
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                Your profile information is connected to the backend. Skill
                assessments and preparation task tracking can be added when
                their backend modules are ready.
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate("/profile")}
            sx={{
              flexShrink: 0,
              textTransform: "none",
              boxShadow: "none",
              "&:hover": { boxShadow: "none" },
            }}
          >
            View Profile
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          width: 36,
          height: 36,
          flexShrink: 0,
          borderRadius: 1.5,
          color: "#4569d4",
          bgcolor: "#f0f3fc",
        }}
      >
        {icon}
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>

        <Typography
          variant="body2"
          fontWeight={650}
          sx={{ overflowWrap: "anywhere" }}
        >
          {value || "Not provided"}
        </Typography>
      </Box>
    </Box>
  );
}

export default Dashboard;
