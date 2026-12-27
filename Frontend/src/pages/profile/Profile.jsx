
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
  TextField,
  Typography,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CodeIcon from "@mui/icons-material/Code";
import EditIcon from "@mui/icons-material/Edit";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WorkIcon from "@mui/icons-material/Work";

import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import mockSkills from "../../data/mockSkills";
import mockTasks from "../../data/mockTasks";
import { getMyProfile, updateMyProfile } from "../../services/profileService";

const skills = Array.isArray(mockSkills) ? mockSkills : [];
const tasks = Array.isArray(mockTasks) ? mockTasks : [];

const panelSx = {
  height: "100%",
  border: "1px solid #e2e8f0",
  borderRadius: 3,
  boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
};

const emptyProfile = {
  userId: null,
  fullName: "",
  email: "",
  role: "",
  college: "",
  degree: "",
  specialization: "",
  graduationYear: "",
  targetRole: "",
  experienceLevel: "",
  bio: "",
  resumeUrl: "",
};

function getInitials(name) {
  return typeof name === "string"
    ? name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
        .map((word) => word[0].toUpperCase()).join("")
    : "";
}

function getFiniteNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;

  if (typeof value === "string" && value.trim()) {
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  return null;
}

function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await getMyProfile();

        if (active) {
          setProfile({
            ...emptyProfile,
            ...data,
            graduationYear: data.graduationYear ?? "",
          });
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load your profile.");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  const completedTasks = tasks.filter(
    (task) => task?.completed === true
  ).length;

  const remainingTasks = tasks.length - completedTasks;

  const prioritySkills = [...skills]
    .map((skill) => {
      const level = getFiniteNumber(skill.level);
      const required = getFiniteNumber(skill.required);

      return {
        ...skill,
        gap:
          level !== null && required !== null
            ? Math.max(required - level, 0)
            : null,
      };
    })
    .filter((skill) => skill.gap !== null)
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 3);

  const information = [
    { key: "fullName", label: "Full Name", value: profile.fullName, icon: <PersonIcon /> },
    { key: "email", label: "Email", value: profile.email, icon: <EmailIcon /> },
    { key: "college", label: "College", value: profile.college, icon: <SchoolIcon /> },
    { key: "degree", label: "Degree", value: profile.degree, icon: <SchoolIcon /> },
    { key: "specialization", label: "Specialization", value: profile.specialization, icon: <CodeIcon /> },
    { key: "graduationYear", label: "Graduation Year", value: profile.graduationYear, icon: <CalendarTodayIcon /> },
    { key: "experienceLevel", label: "Experience Level", value: profile.experienceLevel, icon: <WorkIcon /> },
  ];

  const handleProfileChange = (field) => (event) => {
    setProfile((current) => ({
      ...current,
      [field]: event.target.value,
    }));
    setError("");
    setSuccess("");
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError("");
      setSuccess("");

      const updated = await updateMyProfile({
        college: profile.college,
        degree: profile.degree,
        specialization: profile.specialization,
        graduationYear:
          profile.graduationYear === ""
            ? null
            : Number(profile.graduationYear),
        targetRole: profile.targetRole,
        experienceLevel: profile.experienceLevel,
        bio: profile.bio,
        resumeUrl: profile.resumeUrl,
      });

      setProfile((current) => ({
        ...current,
        ...updated,
        graduationYear: updated.graduationYear ?? "",
      }));

      setIsEditing(false);
      setSuccess("Your profile has been saved successfully.");
    } catch (err) {
      setError(err.message || "Unable to save your profile.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ maxWidth: 1440, mx: "auto" }}>
        <PageHeader title="My Profile" subtitle="Loading your profile..." />
        <LinearProgress sx={{ mt: 3 }} />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1440, mx: "auto" }}>
      <PageHeader
        title="My Profile"
        subtitle="Your personal details, career direction, and preparation progress."
      />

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

      <Card elevation={0} sx={{ ...panelSx, mb: 2.5 }}>
        <CardContent
          sx={{
            p: { xs: 2.5, sm: 3.5 },
            "&:last-child": { pb: { xs: 2.5, sm: 3.5 } },
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2.5, minWidth: 0 }}>
            <Avatar
              sx={{
                width: 76,
                height: 76,
                bgcolor: "#e8edfc",
                color: "#3157c8",
                fontSize: 27,
                fontWeight: 700,
              }}
            >
              {getInitials(profile.fullName)}
            </Avatar>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h5" component="h2" fontWeight={750}>
                {profile.fullName || "Profile"}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.35 }}>
                {profile.email}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                {profile.targetRole || "Add your career goal"}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              variant="outlined"
              disabled={!isEditing || isSaving}
              onClick={() => {
                getMyProfile()
                  .then((data) => setProfile({
                    ...emptyProfile,
                    ...data,
                    graduationYear: data.graduationYear ?? "",
                  }))
                  .catch((err) => setError(err.message))
                  .finally(() => setIsEditing(false));
              }}
              sx={{ textTransform: "none" }}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              startIcon={!isEditing ? <EditIcon /> : null}
              disabled={isSaving}
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              sx={{ textTransform: "none", boxShadow: "none" }}
            >
              {isSaving
                ? "Saving..."
                : isEditing
                  ? "Save Profile"
                  : "Edit Profile"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.2fr) minmax(320px, 0.8fr)",
          },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        <Card elevation={0} sx={panelSx}>
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography variant="h6" fontWeight={700}>
              Personal Information
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, mb: 2.5 }}>
              Keep your profile details current.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                gap: 2,
              }}
            >
              {information.map((item) => (
                <Box key={item.key} sx={{ minWidth: 0 }}>
                  {isEditing && item.key !== "fullName" && item.key !== "email" ? (
                    <TextField
                      fullWidth
                      size="small"
                      label={item.label}
                      type={item.key === "graduationYear" ? "number" : "text"}
                      value={item.value ?? ""}
                      onChange={handleProfileChange(item.key)}
                    />
                  ) : (
                    <Box sx={{ display: "flex", gap: 1.25, minHeight: 56 }}>
                      <Box sx={{ color: "#4569d4", mt: 0.5 }}>
                        {item.icon}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="caption" color="text.secondary">
                          {item.label}
                        </Typography>
                        <Typography variant="body2" fontWeight={600} sx={{ overflowWrap: "anywhere" }}>
                          {item.value || "Not provided"}
                        </Typography>
                      </Box>
                    </Box>
                  )}
                </Box>
              ))}
            </Box>

            {isEditing && (
              <Box sx={{ display: "grid", gap: 2, mt: 2 }}>
                <TextField
                  fullWidth
                  label="Target Role"
                  size="small"
                  value={profile.targetRole}
                  onChange={handleProfileChange("targetRole")}
                />
                <TextField
                  fullWidth
                  label="Bio"
                  multiline
                  minRows={3}
                  size="small"
                  value={profile.bio}
                  onChange={handleProfileChange("bio")}
                />
                <TextField
                  fullWidth
                  label="Resume URL"
                  size="small"
                  value={profile.resumeUrl}
                  onChange={handleProfileChange("resumeUrl")}
                />
              </Box>
            )}

            {!isEditing && profile.bio && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  About Me
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  {profile.bio}
                </Typography>
              </Box>
            )}

            {!isEditing && profile.resumeUrl && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Resume
                </Typography>
                <Typography
                  component="a"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="body2"
                  sx={{ display: "block", mt: 0.5, overflowWrap: "anywhere" }}
                >
                  View Resume
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>

        <Card elevation={0} sx={panelSx}>
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography variant="h6" fontWeight={700}>
              Career Goal
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, mb: 2.5 }}>
              A clear target keeps your preparation focused.
            </Typography>

            <Box sx={{ display: "grid", gap: 2 }}>
              <CareerDetail icon={<WorkIcon />} label="Target Role" value={profile.targetRole || "Not provided"} />
              <CareerDetail icon={<SchoolIcon />} label="Education" value={[profile.degree, profile.specialization].filter(Boolean).join(" - ") || "Not provided"} />
              <CareerDetail icon={<CalendarTodayIcon />} label="Graduation Year" value={profile.graduationYear || "Not provided"} />
              <CareerDetail icon={<PersonIcon />} label="Experience" value={profile.experienceLevel || "Not provided"} />
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.2fr) minmax(300px, 0.8fr)",
          },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        <Card elevation={0} sx={panelSx}>
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography variant="h6" fontWeight={700}>
              Skill Snapshot
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, mb: 2.5 }}>
              Progress toward the skill levels needed for your target role.
            </Typography>

            {skills.length ? (
              <Box sx={{ display: "grid", gap: 2 }}>
                {skills.map((skill, index) => {
                  const level = getFiniteNumber(skill.level);
                  const required = getFiniteNumber(skill.required);
                  const gap = level !== null && required !== null
                    ? Math.max(required - level, 0)
                    : null;

                  const isHighPriority = prioritySkills
                    .some((priority) => priority.name === skill.name && priority.gap > 0);

                  return (
                    <Box key={skill.name || index}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1, mb: 0.8 }}>
                        <Typography variant="body2" fontWeight={650}>
                          {skill.name || "Skill"}
                        </Typography>
                        {level !== null && (
                          <Typography variant="caption" color="text.secondary">
                            {level}% current
                          </Typography>
                        )}
                      </Box>

                      {level !== null && (
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(Math.max(level, 0), 100)}
                          sx={{ height: 8, borderRadius: 5 }}
                        />
                      )}

                      {isHighPriority && (
                        <Chip label="Focus area" size="small" color="warning" sx={{ mt: 0.8 }} />
                      )}
                    </Box>
                  );
                })}
              </Box>
            ) : (
              <Typography color="text.secondary" variant="body2">
                No skill information available.
              </Typography>
            )}
          </CardContent>
        </Card>

        <Card elevation={0} sx={panelSx}>
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography variant="h6" fontWeight={700}>
              Preparation Summary
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, mb: 2.25 }}>
              Your current progress at a glance.
            </Typography>

            <Box sx={{ display: "grid", gap: 1.25 }}>
              <SummaryMetric icon={<TrendingUpIcon />} label="Tasks Completed" value={completedTasks} />
              <SummaryMetric icon={<CalendarTodayIcon />} label="Tasks Remaining" value={remainingTasks} />
            </Box>

            <Box sx={{ display: "grid", gap: 1.25, mt: 2.5 }}>
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate("/skills")}
                sx={{ textTransform: "none", boxShadow: "none" }}
              >
                View Skills
              </Button>

              <Button
                variant="outlined"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate("/planner")}
                sx={{ textTransform: "none" }}
              >
                View Preparation Plan
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

function CareerDetail({ icon, label, value }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
      <Box sx={{ color: "#4569d4" }}>{icon}</Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={650} sx={{ overflowWrap: "anywhere" }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

function SummaryMetric({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        p: 1.5,
        borderRadius: 2,
        bgcolor: "#f8fafc",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.1 }}>
        <Box sx={{ color: "#4569d4" }}>{icon}</Box>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
      </Box>
      <Typography variant="body1" fontWeight={700} color="#172554">
        {value}
      </Typography>
    </Box>
  );
}

export default Profile;
