
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import PageHeader from "../../components/PageHeader";

function getRecommendation(value) {
  const recommendations = {
    beginner:
      "Start with the fundamentals. Study basic concepts and practise small exercises regularly.",
    basic:
      "Strengthen your fundamentals by solving practical problems and building small examples.",
    intermediate:
      "Improve your confidence through real-world projects and more challenging exercises.",
    advanced:
      "Maintain your knowledge by working on advanced projects and exploring practical applications.",
  };

  return recommendations[value] || "Continue learning and practising this skill.";
}

function SkillGap() {
  const navigate = useNavigate();

  let results = null;

  try {
    results = JSON.parse(
      localStorage.getItem("smartJobPlannerAssessmentResults") || "null"
    );
  } catch {
    results = null;
  }

  const answers = Array.isArray(results?.answers)
    ? results.answers.filter(
        (item) =>
          item &&
          typeof item.skill === "string" &&
          typeof item.value === "string"
      )
    : [];

  const hasResults = answers.length > 0;

  const improvementSkills = answers.filter(
    (item) => item.value === "beginner" || item.value === "basic"
  );

  const strongerSkills = answers.filter(
    (item) =>
      item.value === "intermediate" || item.value === "advanced"
  );

  const ratingLabels = {
    beginner: "Beginner",
    basic: "Basic",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  const ratingColors = {
    beginner: "error",
    basic: "warning",
    intermediate: "info",
    advanced: "success",
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Skill Gap Analysis"
        subtitle="Understand your current skill levels and identify the areas that need more preparation."
      />

      {!hasResults ? (
        <Card
          elevation={0}
          sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 }, textAlign: "center" }}>
            <Typography variant="h5" fontWeight={700} color="#172554">
              No assessment data available
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1, maxWidth: 550, mx: "auto", lineHeight: 1.7 }}
            >
              Complete your Skill Assessment first. Your responses will be
              used to identify stronger skills and areas that need improvement.
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/assessment")}
              sx={{ mt: 2.5, textTransform: "none", boxShadow: "none" }}
            >
              Take Skill Assessment
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              mb: 2.5,
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography variant="overline" color="text.secondary">
                ANALYSIS SUMMARY
              </Typography>

              <Typography
                variant="h5"
                fontWeight={750}
                color="#172554"
                sx={{ mt: 0.5 }}
              >
                {results.role || "General Assessment"}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                Based on your latest completed self-assessment.
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(3, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="h4" fontWeight={750} color="#172554">
                    {answers.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Skills assessed
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="h4" fontWeight={750} color="#15803d">
                    {strongerSkills.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Stronger areas
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="h4" fontWeight={750} color="#b45309">
                    {improvementSkills.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Areas to improve
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              mb: 2.5,
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} color="#172554">
                Skills to Improve
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                These are the skills you rated Beginner or Basic.
                Focus on strengthening these areas during your preparation.
              </Typography>

              {improvementSkills.length > 0 ? (
                <Stack spacing={1.5} sx={{ mt: 2.5 }}>
                  {improvementSkills.map((item, index) => (
                    <Box
                      key={`${item.skill}-${index}`}
                      sx={{
                        p: 2,
                        border: "1px solid #fed7aa",
                        borderRadius: 2,
                        bgcolor: "#fffaf5",
                      }}
                    >
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        alignItems={{ xs: "flex-start", sm: "center" }}
                        spacing={1}
                      >
                        <Typography fontWeight={700} color="#334155">
                          {item.skill}
                        </Typography>

                        <Chip
                          label={ratingLabels[item.value]}
                          color={ratingColors[item.value]}
                          size="small"
                          variant="outlined"
                        />
                      </Stack>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1, lineHeight: 1.65 }}
                      >
                        {getRecommendation(item.value)}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                  You have no Beginner or Basic ratings in this assessment.
                  Continue practising to maintain your current knowledge.
                </Typography>
              )}
            </CardContent>
          </Card>

          <Card
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              mb: 2.5,
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} color="#15803d">
                Stronger Skills
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                These are the skills you rated Intermediate or Advanced.
              </Typography>

              {strongerSkills.length > 0 ? (
                <Stack spacing={1.25} sx={{ mt: 2 }}>
                  {strongerSkills.map((item, index) => (
                    <Box
                      key={`${item.skill}-${index}`}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 1,
                        p: 1.5,
                        border: "1px solid #bbf7d0",
                        borderRadius: 2,
                      }}
                    >
                      <Typography fontWeight={650} color="#334155">
                        {item.skill}
                      </Typography>

                      <Chip
                        label={ratingLabels[item.value]}
                        color={ratingColors[item.value]}
                        size="small"
                        variant="outlined"
                      />
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                  No skills are currently rated Intermediate or Advanced.
                  Start with the fundamentals and build your confidence.
                </Typography>
              )}
            </CardContent>
          </Card>

          <Card
            elevation={0}
            sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} color="#172554">
                Recommended Next Steps
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75, lineHeight: 1.7 }}
              >
                Use your improvement areas to decide what to study first.
                Practise each topic, complete small projects, and reassess
                your knowledge as you progress.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ mt: 2.5 }}
              >
                <Button
                  variant="contained"
                  onClick={() => navigate("/planner")}
                  sx={{ textTransform: "none", boxShadow: "none" }}
                >
                  Open Preparation Plan
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => navigate("/assessment")}
                  sx={{ textTransform: "none" }}
                >
                  Retake Assessment
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </>
      )}
    </Box>
  );
}

export default SkillGap;
