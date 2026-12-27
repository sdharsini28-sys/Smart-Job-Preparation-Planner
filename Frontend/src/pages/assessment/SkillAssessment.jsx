import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  FormHelperText,
  LinearProgress,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from "@mui/material";

import PageHeader from "../../components/PageHeader";


const defaultQuestions = [
  {
    skill: "Programming Fundamentals",
    prompt: "How would you describe your understanding of programming fundamentals?",
  },
  {
    skill: "SQL",
    prompt: "How comfortable are you writing and understanding SQL queries?",
  },
  {
    skill: "Data Structures",
    prompt: "How confident are you choosing and using common data structures?",
  },
  {
    skill: "Problem Solving",
    prompt: "How confident are you solving programming problems independently?",
  },
];

const roleQuestions = {
  java: [
    { skill: "Java", prompt: "How would you describe your current understanding of Java?" },
    { skill: "Spring Boot", prompt: "How comfortable are you building applications with Spring Boot?" },
    { skill: "SQL", prompt: "How comfortable are you writing SQL queries and working with databases?" },
    { skill: "Data Structures", prompt: "How confident are you using arrays, lists, stacks, and other data structures?" },
  ],
  python: [
    { skill: "Python", prompt: "How comfortable are you writing Python programs?" },
    { skill: "Python OOP", prompt: "How well do you understand classes, objects, inheritance, and polymorphism in Python?" },
    { skill: "SQL", prompt: "How comfortable are you writing SQL queries?" },
    { skill: "Data Structures", prompt: "How confident are you using lists, dictionaries, sets, and other data structures?" },
  ],
  frontend: [
    { skill: "HTML & CSS", prompt: "How comfortable are you creating web pages using HTML and CSS?" },
    { skill: "JavaScript", prompt: "How well do you understand JavaScript fundamentals and DOM manipulation?" },
    { skill: "React", prompt: "How comfortable are you building components and applications using React?" },
    { skill: "Responsive Design", prompt: "How confident are you creating responsive websites for different screen sizes?" },
  ],
  fullstack: [
    { skill: "HTML, CSS & JavaScript", prompt: "How comfortable are you building the frontend of web applications?" },
    { skill: "React", prompt: "How well do you understand React components, hooks, and state management?" },
    { skill: "Backend Development", prompt: "How comfortable are you developing backend APIs using Java or Python?" },
    { skill: "SQL & Databases", prompt: "How confident are you designing databases and writing SQL queries?" },
  ],
  backend: [
    { skill: "Programming", prompt: "How comfortable are you writing backend programs using Java or Python?" },
    { skill: "REST APIs", prompt: "How well do you understand REST API development?" },
    { skill: "Database Management", prompt: "How comfortable are you working with SQL databases?" },
    { skill: "Backend Security", prompt: "How well do you understand authentication and authorization?" },
  ],
  tester: [
    { skill: "Software Testing", prompt: "How well do you understand software testing fundamentals?" },
    { skill: "Manual Testing", prompt: "How comfortable are you preparing and executing test cases?" },
    { skill: "SQL", prompt: "How comfortable are you validating application data using SQL?" },
    { skill: "Automation Testing", prompt: "How familiar are you with automation testing concepts and tools?" },
  ],
  analyst: [
    { skill: "SQL", prompt: "How comfortable are you extracting and analyzing data using SQL?" },
    { skill: "Python", prompt: "How well do you understand Python for data analysis?" },
    { skill: "Statistics", prompt: "How comfortable are you interpreting basic statistical information?" },
    { skill: "Data Visualization", prompt: "How confident are you presenting data through charts and dashboards?" },
  ],
};

function getAssessmentQuestions() {
  try {
    const savedRole = JSON.parse(
      localStorage.getItem("smartJobPlannerTargetRole")
    );

    const title = (savedRole?.title || "").toLowerCase();

    if (title.includes("java")) return roleQuestions.java;
    if (title.includes("python")) return roleQuestions.python;
    if (title.includes("frontend") || title.includes("front-end")) return roleQuestions.frontend;
    if (title.includes("full stack") || title.includes("fullstack")) return roleQuestions.fullstack;
    if (title.includes("backend") || title.includes("back-end")) return roleQuestions.backend;
    if (title.includes("tester") || title.includes("testing") || title.includes("qa")) return roleQuestions.tester;
    if (title.includes("analyst") || title.includes("data")) return roleQuestions.analyst;

    return defaultQuestions;
  } catch {
    return defaultQuestions;
  }
}

const answerOptions = [
  { value: "beginner", label: "Beginner", description: "I am just getting started." },
  { value: "basic", label: "Basic", description: "I know the fundamentals." },
  {
    value: "intermediate",
    label: "Intermediate",
    description: "I can apply this in familiar situations.",
  },
  {
    value: "advanced",
    label: "Advanced",
    description: "I can use this confidently in complex situations.",
  },
];

function SkillAssessment() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [validationMessage, setValidationMessage] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const questions = getAssessmentQuestions();
  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex] || "";
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerChange = (event) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestionIndex]: event.target.value,
    }));
    setValidationMessage("");
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0 && !isComplete) {
      setCurrentQuestionIndex((index) => index - 1);
      setValidationMessage("");
    }
  };

  const handleNext = () => {
    if (isComplete || !currentAnswer) {
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((index) => index + 1);
      setValidationMessage("");
    }
  };

  const handleSubmit = () => {
  if (isComplete) {
    return;
  }

  const unansweredIndex = questions.findIndex(
    (_, index) => !answers[index]
  );

  if (unansweredIndex !== -1) {
    setCurrentQuestionIndex(unansweredIndex);
    setValidationMessage(
      "Please choose a response for each skill before completing the assessment."
    );
    return;
  }

  try {
    const savedRole = JSON.parse(
      localStorage.getItem("smartJobPlannerTargetRole") || "null"
    );

    const results = {
      role: savedRole?.title || "General Assessment",
      completedAt: new Date().toISOString(),
      answers: questions.map((question, index) => {
        const selectedOption = answerOptions.find(
          (option) => option.value === answers[index]
        );

        return {
          skill: question.skill,
          prompt: question.prompt,
          value: answers[index],
          rating: selectedOption?.label || answers[index],
        };
      }),
    };

    localStorage.setItem(
      "smartJobPlannerAssessmentResults",
      JSON.stringify(results)
    );

    setIsComplete(true);
    setValidationMessage("");
  } catch (error) {
    setValidationMessage(
      "Unable to save your assessment. Please try again."
    );
  }
};

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setValidationMessage("");
    setIsComplete(false);
  };

  return (
    <Box sx={{ maxWidth: 960, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Skill Assessment"
        subtitle="Reflect on your current technical knowledge to identify the areas you want to focus on during preparation."
      />

      {isComplete ? (
        <Card
          component="section"
          aria-labelledby="assessment-complete-heading"
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 3,
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography
              id="assessment-complete-heading"
              component="h2"
              variant="h5"
              fontWeight={750}
              color="#172554"
            >
              Self-assessment complete
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.65 }}>
              Your responses are shown below for this page session. They are self-ratings, not a scored test or official certification.
            </Typography>

            <Stack spacing={1.25} sx={{ mt: 2.5 }}>
              {questions.map((question, index) => {
                const selectedOption = answerOptions.find(
                  (option) => option.value === answers[index]
                );

                return (
                  <Box
                    key={question.skill}
                    sx={{
                      display: "flex",
                      alignItems: { xs: "flex-start", sm: "center" },
                      justifyContent: "space-between",
                      flexDirection: { xs: "column", sm: "row" },
                      gap: 0.75,
                      p: 1.5,
                      border: "1px solid #e2e8f0",
                      borderRadius: 2,
                      bgcolor: "#f8fafc",
                    }}
                  >
                    <Typography variant="body2" fontWeight={650} color="#334155">
                      {question.skill}
                    </Typography>
                    <Typography variant="body2" color="primary.main" fontWeight={600}>
                      {selectedOption?.label || "No response"}
                    </Typography>
                  </Box>
                );
              })}
            </Stack>

            <Stack
  direction={{ xs: "column", sm: "row" }}
  spacing={1.5}
  sx={{ mt: 2.5 }}
>
  <Button
    variant="contained"
    onClick={() => navigate("/assessment/result")}
    sx={{ textTransform: "none", boxShadow: "none" }}
  >
    View Assessment Results
  </Button>

  <Button
    variant="outlined"
    onClick={handleRestart}
    sx={{ textTransform: "none" }}
  >
    Start Again
  </Button>
</Stack>
          </CardContent>
        </Card>
      ) : (
        <Card
          component="section"
          aria-labelledby="assessment-question-heading"
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 3,
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                mb: 1,
              }}
            >
              <Typography variant="body2" fontWeight={650} color="#334155">
                Question {currentQuestionIndex + 1} of {questions.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {Math.round(progress)}% through
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progress}
              aria-label="Assessment question progress"
              aria-valuetext={`Question ${currentQuestionIndex + 1} of ${questions.length}`}
              sx={{
                height: 8,
                borderRadius: 999,
                bgcolor: "#e2e8f0",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 999,
                  bgcolor: "#3157c8",
                },
              }}
            />

            <Typography
              id="assessment-question-heading"
              component="h2"
              variant="h6"
              sx={{
                mt: 3,
                color: "#172554",
                fontWeight: 700,
                lineHeight: 1.45,
              }}
            >
              {currentQuestion.prompt}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              Choose the response that best reflects your current confidence.
            </Typography>

            <FormControl
              component="fieldset"
              error={Boolean(validationMessage)}
              sx={{ display: "block", mt: 2.5 }}
            >
              <RadioGroup
                aria-label={`Self-rating for ${currentQuestion.skill}`}
                name={`skill-rating-${currentQuestionIndex}`}
                value={currentAnswer}
                onChange={handleAnswerChange}
              >
                {answerOptions.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    value={option.value}
                    control={<Radio />}
                    label={
                      <Box sx={{ py: 0.25 }}>
                        <Typography variant="body2" fontWeight={650} color="#334155">
                          {option.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {option.description}
                        </Typography>
                      </Box>
                    }
                    sx={{
                      m: 0,
                      mb: 1,
                      px: 1.25,
                      py: 0.75,
                      alignItems: "flex-start",
                      border: "1px solid",
                      borderColor:
                        currentAnswer === option.value ? "#93b4ff" : "#e2e8f0",
                      borderRadius: 2,
                      bgcolor:
                        currentAnswer === option.value ? "#f5f8ff" : "#fff",
                      "& .MuiRadio-root": { mt: -0.25 },
                      "&:hover": { bgcolor: "#f8fafc" },
                    }}
                  />
                ))}
              </RadioGroup>
              {validationMessage ? (
                <FormHelperText role="alert" sx={{ mx: 0, mt: 1 }}>
                  {validationMessage}
                </FormHelperText>
              ) : !currentAnswer ? (
                <FormHelperText sx={{ mx: 0, mt: 1 }}>
                  Select a response to continue.
                </FormHelperText>
              ) : null}
            </FormControl>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 1.5,
                mt: 3,
              }}
            >
              <Button
                type="button"
                variant="outlined"
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                sx={{ textTransform: "none" }}
              >
                Previous
              </Button>
              {currentQuestionIndex < questions.length - 1 ? (
                <Button
                  type="button"
                  variant="contained"
                  onClick={handleNext}
                  disabled={!currentAnswer}
                  sx={{ textTransform: "none", boxShadow: "none" }}
                >
                  Next
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={!currentAnswer}
                  sx={{ textTransform: "none", boxShadow: "none" }}
                >
                  Complete assessment
                </Button>
              )}
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default SkillAssessment;
