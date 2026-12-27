
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
  Alert,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

import PageHeader from "../../components/PageHeader";

const STORAGE_KEY = "smartJobPlannerTargetRole";

const roleRequirements = {
  java: {
    overview:
      "A Java Developer designs, develops, tests, and maintains software applications using Java. The role involves object-oriented programming, backend development, database integration, and building reliable applications.",
    required: [
      "Core Java",
      "Object-Oriented Programming",
      "Collections Framework",
      "Exception Handling",
      "SQL",
      "Data Structures",
    ],
    preferred: [
      "Spring Boot",
      "REST APIs",
      "Hibernate / JPA",
      "Git",
      "Maven",
    ],
  },

  python: {
    overview:
      "A Python Developer builds applications, automation scripts, and backend services using Python. The role requires programming fundamentals, problem-solving, database knowledge, and familiarity with Python libraries.",
    required: [
      "Python Fundamentals",
      "Object-Oriented Programming",
      "Data Structures",
      "Exception Handling",
      "SQL",
      "Problem Solving",
    ],
    preferred: [
      "Django / Flask",
      "REST APIs",
      "Pandas",
      "Git",
      "Testing",
    ],
  },

  frontend: {
    overview:
      "A Frontend Developer creates the user-facing part of web applications. The role focuses on responsive interfaces, reusable components, user experience, and communication with backend APIs.",
    required: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Responsive Design",
      "Web Fundamentals",
    ],
    preferred: [
      "Material UI",
      "Bootstrap",
      "REST API Integration",
      "Git",
      "UI/UX Basics",
    ],
  },

  fullstack: {
    overview:
      "A Full Stack Developer works on both frontend and backend application development. The role involves building user interfaces, developing APIs, managing databases, and integrating complete software systems.",
    required: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Backend Programming",
      "SQL",
    ],
    preferred: [
      "Java / Spring Boot",
      "REST APIs",
      "PostgreSQL",
      "Authentication",
      "Git",
    ],
  },

  backend: {
    overview:
      "A Backend Developer develops the server-side functionality of applications. The role focuses on business logic, API development, database management, authentication, and application security.",
    required: [
      "Java or Python",
      "OOP Concepts",
      "REST APIs",
      "SQL",
      "Database Management",
      "Data Structures",
    ],
    preferred: [
      "Spring Boot",
      "PostgreSQL",
      "JWT Authentication",
      "Hibernate / JPA",
      "Git",
    ],
  },

  tester: {
    overview:
      "A Software Tester checks applications to identify defects and verify that software meets requirements. The role involves test planning, test case preparation, execution, defect reporting, and quality assurance.",
    required: [
      "Software Testing Fundamentals",
      "Manual Testing",
      "Test Case Design",
      "SDLC and STLC",
      "Bug Reporting",
      "Regression Testing",
    ],
    preferred: [
      "Selenium",
      "Automation Testing",
      "API Testing",
      "SQL",
      "JIRA",
    ],
  },

  analyst: {
    overview:
      "A Data Analyst collects, processes, and interprets data to help organizations make informed decisions. The role involves querying databases, analyzing datasets, identifying patterns, and presenting insights.",
    required: [
      "SQL",
      "Excel",
      "Data Analysis",
      "Statistics",
      "Data Visualization",
      "Problem Solving",
    ],
    preferred: [
      "Python",
      "Pandas",
      "Power BI",
      "Tableau",
      "Data Cleaning",
    ],
  },
};

function getRoleKey(title) {
  const normalized = title.toLowerCase();

  if (normalized.includes("java")) return "java";
  if (normalized.includes("python")) return "python";

  if (
    normalized.includes("frontend") ||
    normalized.includes("front-end")
  ) {
    return "frontend";
  }

  if (
    normalized.includes("full stack") ||
    normalized.includes("fullstack")
  ) {
    return "fullstack";
  }

  if (
    normalized.includes("backend") ||
    normalized.includes("back-end")
  ) {
    return "backend";
  }

  if (
    normalized.includes("tester") ||
    normalized.includes("testing") ||
    normalized.includes("qa")
  ) {
    return "tester";
  }

  if (
    normalized.includes("analyst") ||
    normalized.includes("data")
  ) {
    return "analyst";
  }

  return null;
}

function JobDescription() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState(null);

  useEffect(() => {
    try {
      const savedRole = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      if (
        savedRole &&
        typeof savedRole.title === "string" &&
        savedRole.title.trim()
      ) {
        setSelectedRole(savedRole);
      } else {
        setSelectedRole(null);
      }
    } catch {
      setSelectedRole(null);
    }
  }, []);

  const roleTitle = selectedRole?.title?.trim() || "";
  const company = selectedRole?.company?.trim() || "";
  const roleKey = getRoleKey(roleTitle);
  const requirements = roleKey ? roleRequirements[roleKey] : null;

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Job Description & Requirements"
        subtitle="Explore the knowledge and technical skills commonly expected for your selected career role."
      />

      {!selectedRole ? (
        <Card
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <CardContent sx={{ py: 5, px: 3 }}>
            <WorkIcon
              sx={{ fontSize: 44, color: "#64748b", mb: 1.5 }}
            />

            <Typography variant="h6" fontWeight={750} color="#172554">
              Choose a target role first
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1, maxWidth: 500, mx: "auto" }}
            >
              Select your desired career role to view its overview,
              required skills, and preferred skills.
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/job")}
              sx={{ mt: 2.5, textTransform: "none", boxShadow: "none" }}
            >
              Choose Target Role
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Stack spacing={2.5}>
          <Card
            elevation={0}
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                mb={2}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2,
                    bgcolor: "#eff6ff",
                    color: "#3157c8",
                  }}
                >
                  <WorkIcon />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="overline"
                    color="text.secondary"
                    fontWeight={700}
                  >
                    YOUR TARGET CAREER
                  </Typography>

                  <Typography
                    variant="h5"
                    fontWeight={750}
                    color="#172554"
                    sx={{ overflowWrap: "anywhere" }}
                  >
                    {roleTitle}
                  </Typography>
                </Box>
              </Stack>

              {company && (
                <Typography color="text.secondary" sx={{ mb: 1.5 }}>
                  Target Company: {company}
                </Typography>
              )}

              <Divider sx={{ my: 2 }} />

              <Typography
                variant="subtitle1"
                fontWeight={750}
                color="#172554"
              >
                Role Overview
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mt: 1, lineHeight: 1.8 }}
              >
                {requirements
                  ? requirements.overview
                  : `This role involves professional responsibilities related to ${roleTitle}. Develop the relevant technical knowledge, practical experience, communication skills, and problem-solving abilities required for this career.`}
              </Typography>
            </CardContent>
          </Card>

          {requirements ? (
            <>
              <Card
                elevation={0}
                sx={{
                  border: "1px solid #e2e8f0",
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                  <Typography
                    variant="h6"
                    fontWeight={750}
                    color="#172554"
                  >
                    Required Skills
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5, mb: 2 }}
                  >
                    Core skills commonly expected for this role.
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {requirements.required.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        variant="outlined"
                        sx={{
                          borderColor: "#bfdbfe",
                          bgcolor: "#eff6ff",
                          color: "#1e40af",
                          fontWeight: 600,
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>

              <Card
                elevation={0}
                sx={{
                  border: "1px solid #e2e8f0",
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                  <Typography
                    variant="h6"
                    fontWeight={750}
                    color="#172554"
                  >
                    Preferred Skills
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5, mb: 2 }}
                  >
                    Additional technologies and tools that can strengthen
                    your preparation.
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {requirements.preferred.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        sx={{
                          bgcolor: "#f1f5f9",
                          color: "#334155",
                          fontWeight: 600,
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </>
          ) : (
            <Alert severity="info">
              This role does not yet have a predefined skill checklist.
              The overview above is general guidance. You can still use
              your Skill Assessment to evaluate your knowledge.
            </Alert>
          )}

          <Card
            elevation={0}
            sx={{
              border: "1px solid #dbeafe",
              borderRadius: 3,
              bgcolor: "#f8fbff",
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography fontWeight={750} color="#172554">
                Preparation Guidance
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 1, lineHeight: 1.8 }}
              >
                Use these skills as a learning checklist. Complete your
                Skill Assessment, identify the topics that need improvement,
                and practise regularly.
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 1 }}
              >
                These are general role-based suggestions, not verified
                requirements from a specific employer.
              </Typography>
            </CardContent>
          </Card>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            spacing={1.5}
          >
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/job")}
              sx={{ textTransform: "none" }}
            >
              Change Target Role
            </Button>

            <Button
              variant="contained"
              onClick={() => navigate("/assessment")}
              sx={{
                textTransform: "none",
                boxShadow: "none",
                px: 3,
              }}
            >
              Continue to Skill Assessment
            </Button>
          </Stack>
        </Stack>
      )}
    </Box>
  );
}

export default JobDescription;
