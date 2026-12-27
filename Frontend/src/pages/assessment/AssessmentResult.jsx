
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

function AssessmentResult() {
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
    ? results.answers
    : [];

  const hasResults = answers.length > 0;

  const strongSkills = answers.filter(
    (item) =>
      item.value === "intermediate" || item.value === "advanced"
  );

  const improvementSkills = answers.filter(
    (item) =>
      item.value === "beginner" || item.value === "basic"
  );

  const ratingColors = {
    beginner: "error",
    basic: "warning",
    intermediate: "info",
    advanced: "success",
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleString();
  };

  return (
    <Box sx={{ maxWidth: 1040, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Your Assessment Results"
        subtitle="Review your self-ratings and identify the skills you should focus on next."
      />

      {!hasResults ? (
        <Card
          elevation={0}
          sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 }, textAlign: "center" }}>
            <Typography variant="h5" fontWeight={700} color="#172554">
              No assessment results available yet
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1, maxWidth: 550, mx: "auto", lineHeight: 1.7 }}
            >
              Complete your skill self-assessment to see your actual
              responses and areas for improvement here.
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/assessment")}
              sx={{ mt: 2.5, textTransform: "none", boxShadow: "none" }}
            >
              Take the Assessment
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
                ASSESSMENT SUMMARY
              </Typography>

              <Typography
                variant="h5"
                fontWeight={750}
                color="#172554"
                sx={{ mt: 0.5 }}
              >
                {results.role || "General Assessment"}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Completed: {formatDate(results.completedAt)}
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
                    {strongSkills.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Intermediate / Advanced
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="h4" fontWeight={750} color="#b45309">
                    {improvementSkills.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Beginner / Basic
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card
            elevation={0}
            sx={{ border: "1px solid #e2e8f0", borderRadius: 3, mb: 2.5 }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} color="#172554">
                Skill-wise Assessment
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                These ratings reflect your own responses, not an automatically
                scored examination.
              </Typography>

              <Stack spacing={1.5} sx={{ mt: 2.5 }}>
                {answers.map((item, index) => (
                  <Box
                    key={`${item.skill}-${index}`}
                    sx={{
                      p: 2,
                      border: "1px solid #e2e8f0",
                      borderRadius: 2,
                      display: "flex",
                      alignItems: { xs: "flex-start", sm: "center" },
                      justifyContent: "space-between",
                      flexDirection: { xs: "column", sm: "row" },
                      gap: 1,
                    }}
                  >
                    <Box>
                      <Typography fontWeight={650} color="#334155">
                        {item.skill}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.4 }}
                      >
                        {item.prompt}
                      </Typography>
                    </Box>

                    <Chip
                      label={item.rating || item.value || "Not rated"}
                      color={ratingColors[item.value] || "default"}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2.5,
            }}
          >
            <Card
              elevation={0}
              sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" fontWeight={700} color="#15803d">
                  Your Stronger Areas
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Skills you rated Intermediate or Advanced.
                </Typography>

                <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 2 }}>
                  {strongSkills.length > 0 ? (
                    strongSkills.map((item, index) => (
                      <Chip
                        key={`${item.skill}-${index}`}
                        label={item.skill}
                        color="success"
                        variant="outlined"
                      />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No skills in this category yet.
                    </Typography>
                  )}
                </Stack>
              </CardContent>
            </Card>

            <Card
              elevation={0}
              sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" fontWeight={700} color="#b45309">
                  Areas to Improve
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Skills you rated Beginner or Basic.
                </Typography>

                <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 2 }}>
                  {improvementSkills.length > 0 ? (
                    improvementSkills.map((item, index) => (
                      <Chip
                        key={`${item.skill}-${index}`}
                        label={item.skill}
                        color="warning"
                        variant="outlined"
                      />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No skills in this category yet.
                    </Typography>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ mt: 3 }}
          >
            <Button
              variant="contained"
              onClick={() => navigate("/skills")}
              sx={{ textTransform: "none", boxShadow: "none" }}
            >
              Continue to Skill Gap Analysis
            </Button>

            <Button
              variant="outlined"
              onClick={() => navigate("/assessment")}
              sx={{ textTransform: "none" }}
            >
              Retake Assessment
            </Button>
          </Stack>
        </>
      )}
    </Box>
  );
}

export default AssessmentResult;
