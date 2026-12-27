
import { useMemo } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import PageHeader from "../../components/PageHeader";

function getSavedData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function PreparationPlan() {
  const navigate = useNavigate();

  const assessment = getSavedData("smartJobPlannerAssessmentResults");
  const selectedRole = getSavedData("smartJobPlannerTargetRole");

  const role =
    assessment?.role ||
    selectedRole?.title ||
    "Your selected career";

  const answers = Array.isArray(assessment?.answers)
    ? assessment.answers
    : [];

  const improvementSkills = answers.filter((item) => {
    const rating = String(item?.rating || item?.value || "").toLowerCase();
    return rating === "beginner" || rating === "basic";
  });

  const strongerSkills = answers.filter((item) => {
    const rating = String(item?.rating || item?.value || "").toLowerCase();
    return rating === "intermediate" || rating === "advanced";
  });

  const studyTasks = useMemo(
    () =>
      improvementSkills.map((item, index) => ({
        id: index + 1,
        skill: item.skill,
        rating: item.rating || item.value,
        title: `Improve your ${item.skill} skills`,
        activities: [
          `Review the fundamentals of ${item.skill}.`,
          `Study important concepts and practical examples.`,
          `Complete a small exercise or coding task using ${item.skill}.`,
        ],
      })),
    [assessment]
  );

  const hasAssessment = answers.length > 0;

  const metrics = [
    {
      title: "Skills Assessed",
      value: answers.length,
      description: "Skills from your completed assessment",
    },
    {
      title: "Skills to Improve",
      value: improvementSkills.length,
      description: "Beginner and Basic ratings",
    },
    {
      title: "Stronger Skills",
      value: strongerSkills.length,
      description: "Intermediate and Advanced ratings",
    },
    {
      title: "Study Activities",
      value: studyTasks.length * 3,
      description: "Suggested activities for improvement",
    },
  ];

  return (
    <Box sx={{ maxWidth: 1440, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Your Preparation Plan"
        subtitle="Follow a focused study plan based on your selected career and skill assessment."
      />

      <Card
        elevation={0}
        sx={{
          mb: 3,
          border: "1px solid #bfdbfe",
          borderRadius: 3,
          bgcolor: "#eff6ff",
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Typography variant="subtitle1" fontWeight={700} color="#172554">
            Target Role: {role}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5, lineHeight: 1.6 }}
          >
            Your preparation activities are based on the skill ratings saved
            from your latest completed assessment.
          </Typography>
        </CardContent>
      </Card>

      {!hasAssessment ? (
        <Card
          elevation={0}
          sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
        >
          <CardContent sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6" fontWeight={700}>
              Complete your skill assessment first
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
              Your preparation plan will appear after you complete the skill
              assessment.
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate("/assessment")}
              sx={{ textTransform: "none", boxShadow: "none" }}
            >
              Start Skill Assessment
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Box
            component="section"
            aria-label="Preparation overview"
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
            {metrics.map((metric) => (
              <Card
                key={metric.title}
                elevation={0}
                sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
              >
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    {metric.title}
                  </Typography>
                  <Typography
                    variant="h4"
                    fontWeight={700}
                    color="#172554"
                    sx={{ mt: 1 }}
                  >
                    {metric.value}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 0.5 }}
                  >
                    {metric.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "minmax(0, 1.7fr) minmax(280px, 1fr)",
              },
              gap: 2.5,
              alignItems: "start",
            }}
          >
            <Card
              component="section"
              aria-labelledby="roadmap-heading"
              elevation={0}
              sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
            >
              <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
                <Typography
                  id="roadmap-heading"
                  variant="h6"
                  component="h2"
                  fontWeight={700}
                  color="#172554"
                >
                  Your Study Roadmap
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5, mb: 2 }}
                >
                  Focus on these activities to improve your weaker skills.
                </Typography>

                {studyTasks.length > 0 ? (
                  <Stack spacing={2}>
                    {studyTasks.map((task) => (
                      <Card
                        key={task.id}
                        variant="outlined"
                        sx={{ borderRadius: 2 }}
                      >
                        <CardContent>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            flexWrap="wrap"
                            gap={1}
                          >
                            <Typography fontWeight={700} color="#334155">
                              {task.title}
                            </Typography>
                            <Chip
                              label={task.rating}
                              size="small"
                              color="warning"
                              variant="outlined"
                            />
                          </Stack>

                          <Typography
                            variant="body2"
                            fontWeight={600}
                            sx={{ mt: 2, mb: 1 }}
                          >
                            Suggested activities
                          </Typography>

                          <Stack spacing={1}>
                            {task.activities.map((activity, index) => (
                              <Box
                                key={index}
                                sx={{
                                  display: "flex",
                                  alignItems: "flex-start",
                                  gap: 1,
                                }}
                              >
                                <Typography color="primary" fontWeight={700}>
                                  {index + 1}.
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {activity}
                                </Typography>
                              </Box>
                            ))}
                          </Stack>
                        </CardContent>
                      </Card>
                    ))}
                  </Stack>
                ) : (
                  <Typography color="text.secondary" sx={{ py: 2 }}>
                    Great work! No Beginner or Basic skills were identified
                    in your assessment. Continue practising your existing
                    skills and consider taking the assessment again later.
                  </Typography>
                )}
              </CardContent>
            </Card>

            <Stack spacing={2.5}>
              <Card
                component="section"
                aria-labelledby="strong-skills-heading"
                elevation={0}
                sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
              >
                <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
                  <Typography
                    id="strong-skills-heading"
                    component="h2"
                    variant="h6"
                    fontWeight={700}
                    color="#172554"
                  >
                    Your Stronger Skills
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5, mb: 2 }}
                  >
                    Continue practising these skills to maintain your
                    confidence.
                  </Typography>

                  {strongerSkills.length > 0 ? (
                    <Stack spacing={1.25}>
                      {strongerSkills.map((item, index) => (
                        <Box
                          key={`${item.skill}-${index}`}
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <Typography variant="body2" fontWeight={600}>
                            {item.skill}
                          </Typography>
                          <Chip
                            label={item.rating || item.value}
                            size="small"
                            color="success"
                            variant="outlined"
                          />
                        </Box>
                      ))}
                    </Stack>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No Intermediate or Advanced ratings were recorded yet.
                    </Typography>
                  )}
                </CardContent>
              </Card>

              <Card
                component="nav"
                aria-labelledby="plan-navigation-heading"
                elevation={0}
                sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
              >
                <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
                  <Typography
                    id="plan-navigation-heading"
                    component="h2"
                    variant="h6"
                    fontWeight={700}
                    color="#172554"
                  >
                    Continue Preparation
                  </Typography>

                  <Stack spacing={1.25} sx={{ mt: 2 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => navigate("/skills")}
                      sx={{ textTransform: "none", boxShadow: "none" }}
                    >
                      View Skill Gap Analysis
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => navigate("/dsa")}
                      sx={{ textTransform: "none" }}
                    >
                      Start Skill Practice
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => navigate("/assessment")}
                      sx={{ textTransform: "none" }}
                    >
                      Retake Assessment
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 2 }}
          >
            These are suggested study activities generated from your assessment
            ratings. Task completion and study progress are not currently
            saved by this page.
          </Typography>
        </>
      )}
    </Box>
  );
}

export default PreparationPlan;
