
import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

import PageHeader from "../../components/PageHeader";
import ProgressBar from "../../components/ProgressBar";
import StatCard from "../../components/StatCard";

const TASKS_KEY = "smartJobPlannerDailyTasks";
const ASSESSMENT_KEY = "smartJobPlannerAssessmentResults";
const TARGET_ROLE_KEY = "smartJobPlannerTargetRole";

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function getRating(answer) {
  return String(answer?.rating || answer?.value || "")
    .trim()
    .toLowerCase();
}

function getRatingLabel(answer) {
  const rating = getRating(answer);

  const labels = {
    beginner: "Beginner",
    basic: "Basic",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  return labels[rating] || "Not rated";
}

function Progress() {
  const [tasks, setTasks] = useState(() =>
    readStorage(TASKS_KEY, [])
  );

  const assessment = readStorage(ASSESSMENT_KEY, null);
  const selectedRole = readStorage(TARGET_ROLE_KEY, null);

  const answers = Array.isArray(assessment?.answers)
    ? assessment.answers
    : [];

  const targetRole =
    assessment?.role ||
    selectedRole?.title ||
    "Your target job";

  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
      setStorageError("");
    } catch (error) {
      console.error("Unable to save preparation progress.", error);
      setStorageError(
        "Your task progress could not be saved in this browser."
      );
    }
  }, [tasks]);

  const completedCount = tasks.filter(
    (task) => task.completed === true
  ).length;

  const pendingCount = tasks.length - completedCount;

  const completionRate = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const beginnerCount = answers.filter((answer) =>
    ["beginner", "basic"].includes(getRating(answer))
  ).length;

  const strongerCount = answers.filter((answer) =>
    ["intermediate", "advanced"].includes(getRating(answer))
  ).length;

  const metrics = [
    {
      title: "Total preparation tasks",
      value: tasks.length,
      subtitle: "Available activities",
    },
    {
      title: "Completed tasks",
      value: completedCount,
      subtitle: "Marked as completed",
    },
    {
      title: "Pending tasks",
      value: pendingCount,
      subtitle: "Activities remaining",
    },
    {
      title: "Task completion",
      value: `${completionRate}%`,
      subtitle: "Based on available tasks",
    },
  ];

  const handleTaskCompletion = (taskId, completed) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed }
          : task
      )
    );
  };

  return (
    <Box sx={{ maxWidth: 1440, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Your Preparation Progress"
        subtitle={`Track your task completion and assessed skills as you prepare for ${targetRole}.`}
        actions={
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            <Button
              component={Link}
              to="/planner/daily"
              variant="outlined"
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Daily Tasks
            </Button>

            <Button
              component={Link}
              to="/skills"
              variant="outlined"
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Skill Gap Analysis
            </Button>

            <Button
              component={Link}
              to="/planner"
              variant="outlined"
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Preparation Plan
            </Button>
          </Stack>
        }
      />

      {storageError && (
        <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
          {storageError}
        </Alert>
      )}

      <Box
        component="section"
        aria-label="Task progress summary"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            xl: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
          mb: 2.5,
        }}
      >
        {metrics.map((metric) => (
          <StatCard key={metric.title} {...metric} />
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: "minmax(0, 1.4fr) minmax(280px, 1fr)",
          },
          alignItems: "start",
          gap: 2.5,
        }}
      >
        <Stack spacing={2.5} sx={{ minWidth: 0 }}>
          <Card
            component="section"
            aria-label="Task completion progress"
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Typography
                component="h2"
                variant="h6"
                sx={{ color: "#172554", fontWeight: 700, mb: 2 }}
              >
                Task completion
              </Typography>

              {tasks.length === 0 ? (
                <Typography color="text.secondary">
                  No task data is available yet. Complete your skill
                  assessment to generate preparation activities.
                </Typography>
              ) : (
                <>
                  <ProgressBar
                    label="Completed tasks"
                    value={completionRate}
                  />

                  <Stack
                    direction="row"
                    spacing={2}
                    useFlexGap
                    sx={{ flexWrap: "wrap" }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Completed: {completedCount}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Pending: {pendingCount}
                    </Typography>
                  </Stack>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 1.5 }}
                  >
                    Task completion is shared with Daily Tasks and Weekly
                    Plan and saved in this browser.
                  </Typography>
                </>
              )}
            </CardContent>
          </Card>

          <Card
            component="section"
            aria-label="Skill proficiency progress"
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Typography
                component="h2"
                variant="h6"
                sx={{ color: "#172554", fontWeight: 700 }}
              >
                Skill proficiency
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, mb: 2 }}
              >
                Your current skill levels based on your completed
                self-assessment.
              </Typography>

              {answers.length === 0 ? (
                <Box>
                  <Typography color="text.secondary" sx={{ mb: 2 }}>
                    No assessment results are available yet.
                  </Typography>

                  <Button
                    component={Link}
                    to="/assessment"
                    variant="contained"
                    sx={{ textTransform: "none", boxShadow: "none" }}
                  >
                    Start Skill Assessment
                  </Button>
                </Box>
              ) : (
                <Stack spacing={1.25}>
                  {answers.map((answer, index) => (
                    <Box
                      key={`${answer.skill || "skill"}-${index}`}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                        flexWrap: "wrap",
                        p: 1.25,
                        border: "1px solid #e2e8f0",
                        borderRadius: 2,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ color: "#334155", fontWeight: 600 }}
                      >
                        {answer.skill || "Unnamed skill"}
                      </Typography>

                      <Chip
                        size="small"
                        label={getRatingLabel(answer)}
                        sx={{
                          fontWeight: 600,
                          color: ["beginner", "basic"].includes(
                            getRating(answer)
                          )
                            ? "#9a6700"
                            : ["intermediate", "advanced"].includes(
                                getRating(answer)
                              )
                              ? "#166534"
                              : "#475569",
                          bgcolor: ["beginner", "basic"].includes(
                            getRating(answer)
                          )
                            ? "#fffaeb"
                            : ["intermediate", "advanced"].includes(
                                getRating(answer)
                              )
                              ? "#f0fdf4"
                              : "#f1f5f9",
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              )}

              {answers.length > 0 && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mt: 1.5 }}
                >
                  These are self-assessment ratings, not measured exam
                  scores or verified proficiency percentages.
                </Typography>
              )}
            </CardContent>
          </Card>
        </Stack>

        <Stack spacing={2.5} sx={{ minWidth: 0 }}>
          <Card
            component="section"
            aria-label="Preparation activities"
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Typography
                component="h2"
                variant="h6"
                sx={{ color: "#172554", fontWeight: 700 }}
              >
                Preparation activities
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, mb: 1.5 }}
              >
                Update an activity here or on Daily Tasks.
              </Typography>

              {tasks.length === 0 ? (
                <Typography color="text.secondary">
                  No preparation activities are available.
                </Typography>
              ) : (
                <Stack spacing={0.75}>
                  {tasks.map((task) => {
                    const title = task.title || "Untitled task";
                    const completed = task.completed === true;

                    return (
                      <Box
                        key={task.id}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          minWidth: 0,
                          px: 0.5,
                          py: 0.75,
                          borderBottom: "1px solid #f1f5f9",
                          "&:last-child": { borderBottom: 0 },
                        }}
                      >
                        <Checkbox
                          size="small"
                          checked={completed}
                          onChange={(event) =>
                            handleTaskCompletion(
                              task.id,
                              event.target.checked
                            )
                          }
                          inputProps={{
                            "aria-label": `Mark ${title} as ${
                              completed ? "pending" : "completed"
                            }`,
                          }}
                          sx={{
                            p: 0.5,
                            color: "#94a3b8",
                            "&.Mui-checked": { color: "#3157c8" },
                          }}
                        />

                        <Typography
                          variant="body2"
                          sx={{
                            minWidth: 0,
                            flex: "1 1 auto",
                            color: "#334155",
                            lineHeight: 1.5,
                            overflowWrap: "anywhere",
                            textDecoration: completed
                              ? "line-through"
                              : "none",
                          }}
                        >
                          {title}
                        </Typography>

                        <Chip
                          size="small"
                          label={completed ? "Done" : "Pending"}
                          sx={{
                            flex: "0 0 auto",
                            color: completed ? "#166534" : "#475569",
                            bgcolor: completed ? "#f0fdf4" : "#f1f5f9",
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                    );
                  })}
                </Stack>
              )}
            </CardContent>
          </Card>

          <Card
            component="section"
            aria-label="Progress insights and next steps"
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Typography
                component="h2"
                variant="h6"
                sx={{ color: "#172554", fontWeight: 700 }}
              >
                Insights & next steps
              </Typography>

              <Typography
                component="h3"
                variant="subtitle2"
                sx={{ mt: 2, color: "#334155", fontWeight: 700 }}
              >
                Assessment summary
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, lineHeight: 1.6 }}
              >
                You have assessed {answers.length}{" "}
                {answers.length === 1 ? "skill" : "skills"}.{" "}
                {beginnerCount} need more practice, while {strongerCount} are
                currently rated Intermediate or Advanced.
              </Typography>

              <Typography
                component="h3"
                variant="subtitle2"
                sx={{ mt: 2, color: "#334155", fontWeight: 700 }}
              >
                Task summary
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, lineHeight: 1.6 }}
              >
                {tasks.length
                  ? `${completedCount} of ${tasks.length} activities are completed. ${pendingCount} ${
                      pendingCount === 1 ? "activity remains" : "activities remain"
                    } pending.`
                  : "No preparation activities have been generated yet."}
              </Typography>

              <Typography
                component="h3"
                variant="subtitle2"
                sx={{ mt: 2, color: "#334155", fontWeight: 700 }}
              >
                Suggested next steps
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, lineHeight: 1.6 }}
              >
                {pendingCount > 0
                  ? "Continue working through your pending preparation activities and update their status when finished."
                  : tasks.length > 0
                    ? "All available activities are complete. Review your skill assessment and continue practising."
                    : "Complete your skill assessment to receive preparation activities."}
              </Typography>

              <Stack spacing={1} sx={{ mt: 2 }}>
                <Button
                  component={Link}
                  to="/assessment"
                  variant="outlined"
                  sx={{ textTransform: "none" }}
                >
                  Review Skill Assessment
                </Button>

                <Button
                  component={Link}
                  to="/dsa"
                  variant="outlined"
                  sx={{ textTransform: "none" }}
                >
                  Practise Skills
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
}

export default Progress;
