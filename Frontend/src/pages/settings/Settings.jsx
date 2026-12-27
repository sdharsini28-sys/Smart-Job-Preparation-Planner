import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import PageHeader from "../../components/PageHeader";
import mockUser from "../../data/mockUser";
import { useAuth } from "../../context/AuthContext";

const user =
  mockUser && typeof mockUser === "object" && !Array.isArray(mockUser)
    ? mockUser
    : {};

const panelSx = {
  border: "1px solid #e2e8f0",
  borderRadius: 3,
  boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
};

function getText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function Settings() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [preferences, setPreferences] = useState({
    studyDuration: "45",
    preparationFocus: "balanced",
    dailyReminders: true,
    weeklyNotifications: true,
    emailNotifications: false,
  });
  const [saveMessage, setSaveMessage] = useState("");

  const name = getText(user.name);
  const profileEmail = getText(user.email);
  const accountEmail =
    typeof window !== "undefined"
      ? getText(window.localStorage.getItem("userEmail")) || profileEmail
      : profileEmail;
  const targetRole = getText(user.targetRole);

  const handlePreferenceChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      [field]: value,
    }));
    setSaveMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!["30", "45", "60", "90"].includes(preferences.studyDuration)) {
      setSaveMessage("Choose a valid preferred study duration.");
      return;
    }

    if (
      !["balanced", "technical", "dsa", "interview"].includes(
        preferences.preparationFocus
      )
    ) {
      setSaveMessage("Choose a valid preparation focus.");
      return;
    }

    setSaveMessage(
      "Your preferences are applied for this page session only; they are not saved after you leave or refresh."
    );
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <Box sx={{ maxWidth: 1120, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Settings"
        subtitle="Manage your account details and tailor your preparation experience."
      />

      {saveMessage && (
        <Alert
          severity={
            saveMessage.startsWith("Choose a valid") ? "error" : "success"
          }
          role="status"
          sx={{ mb: 2.5, borderRadius: 2 }}
        >
          {saveMessage}
        </Alert>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: "minmax(0, 1.4fr) minmax(280px, 0.8fr)",
          },
          alignItems: "start",
          gap: 2.5,
        }}
      >
        <Stack spacing={2.5} sx={{ minWidth: 0 }}>
          <Card
            component="section"
            aria-labelledby="profile-preferences-heading"
            elevation={0}
            sx={panelSx}
          >
            <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
              <Typography
                id="profile-preferences-heading"
                component="h2"
                variant="h6"
                sx={{ color: "#172554", fontWeight: 700 }}
              >
                Profile preferences
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, mb: 2 }}
              >
                Your profile details are shown here for reference and are not
                changed by these settings.
              </Typography>

              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Name
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "#334155", fontWeight: 600 }}
                  >
                    {name || "Name not available"}
                  </Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Email
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#334155",
                      fontWeight: 600,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {accountEmail || "Email not available"}
                  </Typography>
                </Box>
                {targetRole && (
                  <>
                    <Divider />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Target role
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ color: "#334155", fontWeight: 600 }}
                      >
                        {targetRole}
                      </Typography>
                    </Box>
                  </>
                )}
              </Stack>
            </CardContent>
          </Card>

          <Card
            component="section"
            aria-labelledby="preparation-preferences-heading"
            elevation={0}
            sx={panelSx}
          >
            <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
              <Typography
                id="preparation-preferences-heading"
                component="h2"
                variant="h6"
                sx={{ color: "#172554", fontWeight: 700 }}
              >
                Preparation preferences
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, mb: 2 }}
              >
                Choose a preferred study session length and an area to focus
                on.
              </Typography>

              <Box component="form" onSubmit={handleSave}>
                <Stack spacing={2.25}>
                  <FormControl fullWidth>
                    <InputLabel id="study-duration-label">
                      Preferred study duration
                    </InputLabel>
                    <Select
                      labelId="study-duration-label"
                      id="study-duration"
                      value={preferences.studyDuration}
                      label="Preferred study duration"
                      onChange={handlePreferenceChange("studyDuration")}
                    >
                      <MenuItem value="30">30 minutes</MenuItem>
                      <MenuItem value="45">45 minutes</MenuItem>
                      <MenuItem value="60">60 minutes</MenuItem>
                      <MenuItem value="90">90 minutes</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel id="preparation-focus-label">
                      Preparation focus
                    </InputLabel>
                    <Select
                      labelId="preparation-focus-label"
                      id="preparation-focus"
                      value={preferences.preparationFocus}
                      label="Preparation focus"
                      onChange={handlePreferenceChange("preparationFocus")}
                    >
                      <MenuItem value="balanced">Balanced preparation</MenuItem>
                      <MenuItem value="technical">Technical skills</MenuItem>
                      <MenuItem value="dsa">Data structures & algorithms</MenuItem>
                      <MenuItem value="interview">Interview practice</MenuItem>
                    </Select>
                  </FormControl>

                  <Divider />

                  <Typography
                    component="h3"
                    variant="subtitle2"
                    sx={{ color: "#334155", fontWeight: 700 }}
                  >
                    Reminder preferences
                  </Typography>
                  <Stack spacing={0.5}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.dailyReminders}
                          onChange={handlePreferenceChange("dailyReminders")}
                        />
                      }
                      label="Daily preparation reminders"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.weeklyNotifications}
                          onChange={handlePreferenceChange(
                            "weeklyNotifications"
                          )}
                        />
                      }
                      label="Weekly progress notifications"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.emailNotifications}
                          onChange={handlePreferenceChange(
                            "emailNotifications"
                          )}
                        />
                      }
                      label="Email notifications"
                    />
                  </Stack>

                  <Typography variant="caption" color="text.secondary">
                    Preferences are temporary. Reminder switches do not send
                    notifications.
                  </Typography>

                  <Box>
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{
                        textTransform: "none",
                        fontWeight: 650,
                        boxShadow: "none",
                        bgcolor: "#3157c8",
                        "&:hover": { bgcolor: "#2648ad", boxShadow: "none" },
                      }}
                    >
                      Apply preferences
                    </Button>
                  </Box>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Stack>

        <Card
          component="section"
          aria-labelledby="account-heading"
          elevation={0}
          sx={panelSx}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography
              id="account-heading"
              component="h2"
              variant="h6"
              sx={{ color: "#172554", fontWeight: 700 }}
            >
              Account
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5, mb: 2 }}
            >
              Sign out of your current session on this device.
            </Typography>

            <Box
              sx={{
                p: 1.5,
                border: "1px solid #e2e8f0",
                borderRadius: 2,
                bgcolor: "#f8fafc",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Signed-in account
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mt: 0.25,
                  color: "#334155",
                  fontWeight: 600,
                  overflowWrap: "anywhere",
                }}
              >
                {accountEmail || name || "Account details unavailable"}
              </Typography>
            </Box>

            <Button
              fullWidth
              variant="outlined"
              onClick={handleLogout}
              sx={{
                mt: 2,
                minHeight: 42,
                color: "#b42318",
                borderColor: "#fecdca",
                textTransform: "none",
                fontWeight: 650,
                "&:hover": {
                  bgcolor: "#fef3f2",
                  borderColor: "#fda29b",
                },
              }}
            >
              Log out
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default Settings;
