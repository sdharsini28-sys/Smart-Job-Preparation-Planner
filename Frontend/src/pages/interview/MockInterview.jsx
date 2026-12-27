import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

import PageHeader from "../../components/PageHeader";
import ProgressBar from "../../components/ProgressBar";
import mockUser from "../../data/mockUser";

const interviewCategories = [
  {
    id: "technical",
    label: "Technical Interview",
    description: "Explore programming concepts, backend development, and APIs.",
    questions: [
      {
        id: "technical-java-oop",
        prompt:
          "How would you explain the four main principles of object-oriented programming, and when have you used them?",
        guidance:
          "Define the principles in your own words, then connect one or two to a concrete design or coding example.",
      },
      {
        id: "technical-spring-di",
        prompt:
          "What is dependency injection, and how does Spring use it to manage application components?",
        guidance:
          "Explain the idea of supplying dependencies from outside a class, then describe how that helps with loose coupling and testing.",
      },
      {
        id: "technical-api",
        prompt:
          "How would you design a REST endpoint for creating a resource, including its response and common error cases?",
        guidance:
          "Cover the HTTP method and status codes, request validation, response shape, and how you would handle invalid or conflicting input.",
      },
      {
        id: "technical-sql",
        prompt:
          "When would you use an INNER JOIN instead of a LEFT JOIN in SQL?",
        guidance:
          "Describe which rows each join keeps and give a small example of the relationship or report you have in mind.",
      },
    ],
  },
  {
    id: "hr",
    label: "HR Interview",
    description: "Practise introducing yourself and discussing your career goals.",
    questions: [
      {
        id: "hr-introduction",
        prompt: "Could you tell me about yourself and your professional goals?",
        guidance:
          "Keep your introduction focused: briefly cover your background, relevant strengths or experience, and what you hope to contribute next.",
      },
      {
        id: "hr-motivation",
        prompt: "What interests you about this role and the work it involves?",
        guidance:
          "Connect specific responsibilities or skills you want to use with the kind of contribution you hope to make.",
      },
      {
        id: "hr-strengths",
        prompt:
          "What is one strength you would bring to a development team? Can you give an example?",
        guidance:
          "Choose a relevant strength and support it with a concise example of how you applied it and what you learned.",
      },
    ],
  },
  {
    id: "behavioral",
    label: "Behavioral Interview",
    description: "Reflect on how you approach challenges and collaboration.",
    questions: [
      {
        id: "behavioral-challenge",
        prompt:
          "Tell me about a challenging problem you worked through. How did you approach it?",
        guidance:
          "Use a clear structure such as STAR: situation, task, actions you took, and the outcome or lesson.",
      },
      {
        id: "behavioral-teamwork",
        prompt:
          "Describe a time you worked with others to complete a project or solve a problem.",
        guidance:
          "Explain your contribution, how you communicated or coordinated, and what the group accomplished.",
      },
      {
        id: "behavioral-feedback",
        prompt:
          "How have you responded to constructive feedback on your work?",
        guidance:
          "Share what the feedback was, how you considered or acted on it, and what changed in your approach afterward.",
      },
    ],
  },
];

function MockInterview() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    interviewCategories[0].id
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSessionStarted, setIsSessionStarted] = useState(false);
  const [isSessionComplete, setIsSessionComplete] = useState(false);

  const selectedCategory = interviewCategories.find(
    (category) => category.id === selectedCategoryId
  );
  const questions = Array.isArray(selectedCategory?.questions)
    ? selectedCategory.questions.filter(
        (question) =>
          question &&
          typeof question.id === "string" &&
          typeof question.prompt === "string"
      )
    : [];
  const currentQuestion = questions[currentQuestionIndex];
  const answerKey = currentQuestion
    ? `${selectedCategoryId}:${currentQuestion.id}`
    : "";
  const currentAnswer = answerKey ? answers[answerKey] || "" : "";
  const answeredCount = useMemo(
    () =>
      interviewCategories.reduce(
        (count, category) =>
          count +
          category.questions.filter((question) =>
            (answers[`${category.id}:${question.id}`] || "").trim()
          ).length,
        0
      ),
    [answers]
  );
  const totalQuestionCount = interviewCategories.reduce(
    (count, category) =>
      count + (Array.isArray(category.questions) ? category.questions.length : 0),
    0
  );
  const targetRole =
    typeof mockUser?.targetRole === "string" ? mockUser.targetRole.trim() : "";

  const handleCategoryChange = (event, nextCategoryId) => {
    if (!nextCategoryId) {
      return;
    }

    setSelectedCategoryId(nextCategoryId);
    setCurrentQuestionIndex(0);
    setIsSessionStarted(false);
    setIsSessionComplete(false);
  };

  const handleAnswerChange = (event) => {
    if (!answerKey) {
      return;
    }

    const value = event.target.value;
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [answerKey]: value,
    }));
  };

  const startSession = () => {
    setCurrentQuestionIndex(0);
    setIsSessionComplete(false);
    setIsSessionStarted(true);
  };

  const showPreviousQuestion = () => {
    setCurrentQuestionIndex((index) => Math.max(0, index - 1));
  };

  const showNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((index) => index + 1);
      return;
    }

    setIsSessionComplete(true);
  };

  return (
    <Box sx={{ maxWidth: 1120, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Mock Interview Practice"
        subtitle="Prepare for technical and HR interviews by practising thoughtful, structured answers at your own pace."
      />

      {targetRole && (
        <Alert severity="info" role="note" sx={{ mb: 2.5, borderRadius: 2 }}>
          Technical prompts include examples relevant to the demo profile’s
          target role: <strong>{targetRole}</strong>. Prompts are practice
          material, not a company-specific interview set.
        </Alert>
      )}

      <Card
        component="section"
        aria-label="Interview question categories"
        elevation={0}
        sx={{
          mb: 2.5,
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          bgcolor: "#fff",
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Typography
            component="h2"
            variant="subtitle1"
            sx={{ mb: 1.5, color: "#172554", fontWeight: 700 }}
          >
            Choose a practice category
          </Typography>
          <ToggleButtonGroup
            value={selectedCategoryId}
            exclusive
            onChange={handleCategoryChange}
            aria-label="Interview question category"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              "& .MuiToggleButtonGroup-grouped": {
                border: "1px solid #cbd5e1 !important",
                borderRadius: "8px !important",
                textTransform: "none",
                fontWeight: 600,
                px: { xs: 1.25, sm: 2 },
                py: 1,
              },
              "& .Mui-selected": {
                color: "#1d4ed8 !important",
                bgcolor: "#eff6ff !important",
                borderColor: "#93c5fd !important",
              },
            }}
          >
            {interviewCategories.map((category) => (
              <ToggleButton
                key={category.id}
                value={category.id}
                aria-label={category.label}
              >
                {category.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1.25, lineHeight: 1.6 }}
          >
            {selectedCategory?.description}
          </Typography>
        </CardContent>
      </Card>

      <Alert severity="info" role="note" sx={{ mb: 2.5, borderRadius: 2 }}>
        Your written responses stay in this page while it is open. They are
        temporary, are not permanently saved, and are not scored or evaluated.
      </Alert>

      {questions.length === 0 ? (
        <Card
          role="status"
          elevation={0}
          sx={{ border: "1px dashed #cbd5e1", borderRadius: 3 }}
        >
          <CardContent sx={{ py: 4, textAlign: "center" }}>
            <Typography
              component="h2"
              variant="subtitle1"
              sx={{ color: "#172554", fontWeight: 700 }}
            >
              No questions available
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Choose another category to continue practising.
            </Typography>
          </CardContent>
        </Card>
      ) : isSessionComplete ? (
        <Card
          component="section"
          aria-labelledby="interview-complete-heading"
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 3,
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography
              id="interview-complete-heading"
              component="h2"
              variant="h5"
              sx={{ color: "#172554", fontWeight: 750 }}
            >
              Practice session complete
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mt: 1, lineHeight: 1.65 }}
            >
              You finished the {selectedCategory?.label.toLowerCase()} question
              set. You wrote responses to {answeredCount} of{" "}
              {totalQuestionCount} questions across all categories. Use your
              answers to reflect on what you would like to practise next.
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              This is a completion recap only, not an interview score or
              assessment.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              sx={{ mt: 2.5 }}
            >
              <Button
                variant="contained"
                onClick={startSession}
                sx={{
                  textTransform: "none",
                  fontWeight: 650,
                  boxShadow: "none",
                  bgcolor: "#3157c8",
                  "&:hover": { bgcolor: "#2648ad", boxShadow: "none" },
                }}
              >
                Practise this category again
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setAnswers({});
                  setCurrentQuestionIndex(0);
                  setIsSessionComplete(false);
                  setIsSessionStarted(false);
                }}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderColor: "#cbd5e1",
                }}
              >
                Restart and clear responses
              </Button>
            </Stack>
          </CardContent>
        </Card>
      ) : !isSessionStarted ? (
        <Card
          component="section"
          aria-label="Start an interview practice session"
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 3,
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography
              component="h2"
              variant="h6"
              sx={{ color: "#172554", fontWeight: 700 }}
            >
              {selectedCategory?.label}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.75, lineHeight: 1.6 }}
            >
              This practice set has {questions.length}{" "}
              {questions.length === 1 ? "question" : "questions"}. Take your
              time to write a response; you can move between questions without
              answering.
            </Typography>
            <Button
              variant="contained"
              onClick={startSession}
              sx={{
                mt: 2,
                textTransform: "none",
                fontWeight: 650,
                boxShadow: "none",
                bgcolor: "#3157c8",
                "&:hover": { bgcolor: "#2648ad", boxShadow: "none" },
              }}
            >
              Start practice
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card
          component="section"
          aria-labelledby="interview-question-heading"
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 3,
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
              spacing={1}
              sx={{ mb: 2 }}
            >
              <Chip
                label={selectedCategory?.label || "Interview Practice"}
                size="small"
                sx={{
                  alignSelf: { xs: "flex-start", sm: "center" },
                  color: "#1d4ed8",
                  bgcolor: "#eff6ff",
                  border: "1px solid #bfdbfe",
                  fontWeight: 600,
                }}
              />
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontVariantNumeric: "tabular-nums" }}
              >
                Question {currentQuestionIndex + 1} of {questions.length}
              </Typography>
            </Stack>

            <ProgressBar
              label="Session progress"
              value={((currentQuestionIndex + 1) / questions.length) * 100}
            />

            <Typography
              id="interview-question-heading"
              component="h2"
              variant="h5"
              sx={{
                mt: 2,
                color: "#172554",
                fontWeight: 700,
                lineHeight: 1.4,
                overflowWrap: "anywhere",
              }}
            >
              {currentQuestion?.prompt}
            </Typography>

            <TextField
              id="interview-answer"
              label="Your response"
              value={currentAnswer}
              onChange={handleAnswerChange}
              multiline
              minRows={6}
              maxRows={14}
              fullWidth
              placeholder="Take a moment to organize your thoughts, then write your response here…"
              inputProps={{ "aria-describedby": "answer-helper-text" }}
              sx={{ mt: 2.5 }}
              helperText={
                <span id="answer-helper-text">
                  Your response is temporary and will not be automatically
                  scored.
                </span>
              }
            />

            <Box
              component="aside"
              aria-label="Answer guidance"
              sx={{
                mt: 2.5,
                p: { xs: 1.5, sm: 2 },
                border: "1px solid #bfdbfe",
                borderRadius: 2,
                bgcolor: "#eff6ff",
              }}
            >
              <Typography
                component="h3"
                variant="subtitle2"
                sx={{ color: "#172554", fontWeight: 700 }}
              >
                Answer guidance
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5, lineHeight: 1.65 }}
              >
                {currentQuestion?.guidance ||
                  "Answer clearly, support your points with a relevant example, and explain what you learned."}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 0.75 }}
              >
                These are general practice tips, not an official sample answer.
              </Typography>
            </Box>

            <Stack
              direction={{ xs: "column-reverse", sm: "row" }}
              justifyContent="space-between"
              spacing={1}
              sx={{ mt: 3 }}
            >
              <Button
                variant="outlined"
                onClick={showPreviousQuestion}
                disabled={currentQuestionIndex === 0}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderColor: "#cbd5e1",
                }}
              >
                Previous
              </Button>
              <Button
                variant="contained"
                onClick={showNextQuestion}
                sx={{
                  textTransform: "none",
                  fontWeight: 650,
                  boxShadow: "none",
                  bgcolor: "#3157c8",
                  "&:hover": { bgcolor: "#2648ad", boxShadow: "none" },
                }}
              >
                {currentQuestionIndex === questions.length - 1
                  ? "Finish practice"
                  : "Next question"}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default MockInterview;
