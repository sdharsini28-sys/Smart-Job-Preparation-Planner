
import { useEffect, useMemo, useState } from "react";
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

const filters = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

const STORAGE_KEY = "smartJobPlannerDailyTasks";
const ASSESSMENT_KEY = "smartJobPlannerAssessmentResults";

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function createTasks() {
  const assessment = readStorage(ASSESSMENT_KEY);
  const answers = Array.isArray(assessment?.answers)
    ? assessment.answers
    : [];

  const previousTasks = readStorage(STORAGE_KEY);
  const previousStatus = new Map(
    Array.isArray(previousTasks)
      ? previousTasks.map((task) => [task.id, task.completed === true])
      : []
  );

  const activities = [];

  answers.forEach((item) => {
    const skill = typeof item?.skill === "string" ? item.skill.trim() : "";
    const rating = String(item?.rating || item?.value || "").toLowerCase();

    if (!skill || !["beginner", "basic"].includes(rating)) {
      return;
    }

    const suggestions = [
      `Review the fundamentals and basic concepts of ${skill}.`,
      `Study important ${skill} concepts with practical examples.`,
      `Complete a small exercise or coding task using ${skill}.`,
    ];

    suggestions.forEach((description, index) => {
      const id = `${skill.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`;

      activities.push({
        id,
        title: [
          `Learn ${skill} fundamentals`,
          `Practise ${skill} concepts`,
          `Complete a ${skill} exercise`,
        ][index],
        description,
        category: skill,
        priority: rating === "beginner" ? "High" : "Medium",
        duration: "30 minutes",
        completed: previousStatus.get(id) || false,
      });
    });
  });

  return activities;
}

function getPriorityStyles(priority) {
  switch (String(priority || "").toLowerCase()) {
    case "high":
      return {
        color: "#b42318",
        bgcolor: "#fef3f2",
        borderColor: "#fecdca",
      };
    case "medium":
      return {
        color: "#9a6700",
        bgcolor: "#fffaeb",
        borderColor: "#fedf89",
      };
    default:
      return {
        color: "#475569",
        bgcolor: "#f1f5f9",
        borderColor: "#cbd5e1",
      };
  }
}

function DailyTasks() {
  const [tasks, setTasks] = useState(() => createTasks());
  const [filter, setFilter] = useState("all");
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      setStorageError("");
    } catch (error) {
      console.error("Unable to save daily task progress.", error);
      setStorageError(
        "Your task progress could not be saved in this browser."
      );
    }
  }, [tasks]);

  const todayLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date()),
    []
  );

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  const completionRate = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") {
      return task.completed;
    }

    if (filter === "pending") {
      return !task.completed;
    }

    return true;
  });

  const handleTaskCompletion = (taskId, completed) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed }
          : task
      )
    );
  };

  const hasAssessment = tasks.length > 0;

  return (
    <Box sx={{ maxWidth: 1440, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Daily Preparation Tasks"
        subtitle="Build a steady preparation habit by completing one focused activity at a time."
        actions={
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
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

      <Typography
        component="p"
        variant="body2"
        color="text.secondary"
        sx={{ mb: 2.5, fontWeight: 600 }}
      >
        {todayLabel}
      </Typography>

      {storageError && (
        <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
          {storageError}
        </Alert>
      )}

      {!hasAssessment ? (
        <Card
          elevation={0}
          sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
        >
          <CardContent sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6" fontWeight={700}>
              No daily tasks available yet
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
              Complete your skill assessment to generate personalized
              preparation activities.
            </Typography>

            <Button
              component={Link}
              to="/assessment"
              variant="contained"
              sx={{ textTransform: "none", boxShadow: "none" }}
            >
              Start Skill Assessment
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card
            component="section"
            aria-label="Task progress summary"
            elevation={0}
            sx={{
              mb: 2.5,
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              bgcolor: "#fff",
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(4, minmax(0, 1fr))",
                  },
                  gap: { xs: 1.5, sm: 2 },
                  mb: 2.5,
                }}
              >
                {[
                  { label: "Total tasks", value: tasks.length },
                  { label: "Completed", value: completedCount },
                  { label: "Pending", value: pendingCount },
                  { label: "Completion", value: `${completionRate}%` },
                ].map(({ label, value }) => (
                  <Box key={label} sx={{ minWidth: 0 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 0.5 }}
                    >
                      {label}
                    </Typography>

                    <Typography
                      variant="h5"
                      component="p"
                      sx={{
                        color: "#172554",
                        fontWeight: 750,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {value}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <ProgressBar
                label="Preparation task completion"
                value={completionRate}
              />

              <Typography variant="caption" color="text.secondary">
                Your task completion status is saved in this browser.
              </Typography>
            </CardContent>
          </Card>

          <Card
            component="section"
            aria-label="Preparation task list"
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              bgcolor: "#fff",
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: { xs: "stretch", sm: "center" },
                  justifyContent: "space-between",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 1.5,
                  mb: 2,
                }}
              >
                <Box>
                  <Typography
                    component="h2"
                    variant="h6"
                    sx={{ color: "#172554", fontWeight: 700 }}
                  >
                    Your Daily Activities
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {tasks.length}{" "}
                    {tasks.length === 1 ? "activity" : "activities"}
                  </Typography>
                </Box>

                <Stack
                  direction="row"
                  spacing={0.75}
                  role="group"
                  aria-label="Filter tasks"
                  sx={{ flexWrap: "wrap" }}
                >
                  {filters.map(({ value, label }) => {
                    const count =
                      value === "all"
                        ? tasks.length
                        : value === "completed"
                          ? completedCount
                          : pendingCount;

                    return (
                      <Button
                        key={value}
                        type="button"
                        size="small"
                        variant={
                          filter === value ? "contained" : "outlined"
                        }
                        aria-pressed={filter === value}
                        onClick={() => setFilter(value)}
                        sx={{
                          px: 1.5,
                          borderRadius: 2,
                          textTransform: "none",
                          fontWeight: 650,
                          boxShadow: "none",
                          ...(filter === value
                            ? {
                                bgcolor: "#3157c8",
                                "&:hover": {
                                  bgcolor: "#2648ad",
                                  boxShadow: "none",
                                },
                              }
                            : {
                                color: "#475569",
                                borderColor: "#cbd5e1",
                              }),
                        }}
                      >
                        {label} ({count})
                      </Button>
                    );
                  })}
                </Stack>
              </Box>

              {filteredTasks.length === 0 ? (
                <Box
                  role="status"
                  sx={{
                    px: { xs: 1, sm: 2 },
                    py: { xs: 4, sm: 5 },
                    textAlign: "center",
                    border: "1px dashed #cbd5e1",
                    borderRadius: 2.5,
                    bgcolor: "#f8fafc",
                  }}
                >
                  <Typography
                    component="h3"
                    variant="subtitle1"
                    sx={{ color: "#172554", fontWeight: 700 }}
                  >
                    {filter === "completed"
                      ? "No completed tasks yet"
                      : filter === "pending"
                        ? "All tasks completed!"
                        : "No activities available"}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    Try another filter or continue your preparation.
                  </Typography>
                </Box>
              ) : (
                <Stack spacing={1.25}>
                  {filteredTasks.map((task) => {
                    const priorityStyles = getPriorityStyles(task.priority);

                    return (
                      <Card
                        key={task.id}
                        component="article"
                        elevation={0}
                        sx={{
                          border: "1px solid #e2e8f0",
                          borderRadius: 2.5,
                          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
                          "&:hover": { borderColor: "#cbd5e1" },
                        }}
                      >
                        <CardContent
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: { xs: 1, sm: 1.5 },
                            p: { xs: 1.75, sm: 2 },
                            "&:last-child": {
                              pb: { xs: 1.75, sm: 2 },
                            },
                          }}
                        >
                          <Checkbox
                            checked={task.completed}
                            onChange={(event) =>
                              handleTaskCompletion(
                                task.id,
                                event.target.checked
                              )
                            }
                            inputProps={{
                              "aria-label": `Mark ${task.title} as ${
                                task.completed ? "pending" : "completed"
                              }`,
                            }}
                            sx={{
                              mt: -0.5,
                              ml: -0.5,
                              p: 0.75,
                              color: "#94a3b8",
                              "&.Mui-checked": { color: "#3157c8" },
                            }}
                          />

                          <Box sx={{ flex: "1 1 auto", minWidth: 0 }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: {
                                  xs: "flex-start",
                                  sm: "center",
                                },
                                justifyContent: "space-between",
                                flexDirection: {
                                  xs: "column",
                                  sm: "row",
                                },
                                gap: 1,
                              }}
                            >
                              <Typography
                                component="h3"
                                variant="subtitle1"
                                sx={{
                                  minWidth: 0,
                                  color: "#172554",
                                  fontWeight: 650,
                                  lineHeight: 1.4,
                                  textDecoration: task.completed
                                    ? "line-through"
                                    : "none",
                                  overflowWrap: "anywhere",
                                }}
                              >
                                {task.title}
                              </Typography>

                              <Chip
                                size="small"
                                label={
                                  task.completed ? "Completed" : "Pending"
                                }
                                sx={{
                                  flex: "0 0 auto",
                                  color: task.completed
                                    ? "#166534"
                                    : "#475569",
                                  bgcolor: task.completed
                                    ? "#f0fdf4"
                                    : "#f1f5f9",
                                  border: `1px solid ${
                                    task.completed ? "#bbf7d0" : "#e2e8f0"
                                  }`,
                                  fontWeight: 600,
                                }}
                              />
                            </Box>

                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                mt: 0.5,
                                lineHeight: 1.6,
                                overflowWrap: "anywhere",
                              }}
                            >
                              {task.description}
                            </Typography>

                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: 0.75,
                                mt: 1.25,
                              }}
                            >
                              <Chip
                                label={task.category}
                                size="small"
                                variant="outlined"
                                sx={{
                                  color: "#334155",
                                  borderColor: "#cbd5e1",
                                  fontWeight: 500,
                                }}
                              />

                              <Chip
                                label={`${task.priority} priority`}
                                size="small"
                                sx={{
                                  color: priorityStyles.color,
                                  bgcolor: priorityStyles.bgcolor,
                                  border: `1px solid ${priorityStyles.borderColor}`,
                                  fontWeight: 600,
                                }}
                              />

                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ px: 0.5 }}
                              >
                                {task.duration}
                              </Typography>
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    );
                  })}
                </Stack>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </Box>
  );
}

export default DailyTasks;
