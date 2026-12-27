import { useState } from "react";
import {
  getPracticeQuestions,
  checkPracticeAnswer,
} from "../../services/practiceQuestionService";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import PageHeader from "../../components/PageHeader";

const skillData = [
  { id: 2, name: "Java", icon: "☕", description: "Core Java, OOP and programming fundamentals" },
  { id: 3, name: "Python", icon: "🐍", description: "Python syntax, data types and fundamentals" },
  { id: 4, name: "SQL", icon: "🗄️", description: "Queries, joins and database concepts" },
  { id: 5, name: "Spring Boot", icon: "🌱", description: "Spring Boot, REST APIs and backend concepts" },
  { id: 6, name: "React", icon: "⚛️", description: "Components, props, hooks and frontend concepts" },
  { id: 7, name: "DSA", icon: "🧩", description: "Arrays, strings, searching and algorithms" },
  { id: 8, name: "Software Testing", icon: "🧪", description: "SDLC, STLC, test cases and testing techniques" },
  { id: 9, name: "Aptitude", icon: "🧠", description: "Quantitative aptitude and logical reasoning" },
];

function SkillPractice() {
  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [checkingAnswer, setCheckingAnswer] = useState(false);
const [answerResult, setAnswerResult] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [completedSkills, setCompletedSkills] = useState([]);

  const startPractice = async (skill) => {
  setSelectedSkill(skill);
  setQuestionIndex(0);
  setSelectedAnswer(null);
  setScore(0);
  setFinished(false);
  setAnswerResult(null);
  setError("");
  setLoading(true);

  try {
    const response = await getPracticeQuestions(skill.id);

    const questions = Array.isArray(response)
      ? response
      : response?.data || [];

    if (questions.length === 0) {
      setError("No practice questions available for this skill.");
      setSelectedSkill(null);
      return;
    }

    setSelectedSkill({
      ...skill,
      questions,
    });
  } catch (err) {
    setError(err.message || "Unable to load practice questions.");
    setSelectedSkill(null);
  } finally {
    setLoading(false);
  }
};

  const currentQuestion = selectedSkill?.questions?.[questionIndex];

const handleAnswer = async (index) => {
  if (selectedAnswer !== null || checkingAnswer) return;

  setSelectedAnswer(index);
  setCheckingAnswer(true);
  setAnswerResult(null);

  try {
    const selectedOption = String.fromCharCode(65 + index);

    const result = await checkPracticeAnswer(
      currentQuestion.id,
      selectedOption
    );

    setAnswerResult(result);

    if (result.correct) {
      setScore((previous) => previous + 1);
    }
  } catch (err) {
    setError(err.message || "Unable to check your answer.");
    setSelectedAnswer(null);
  } finally {
    setCheckingAnswer(false);
  }
};

  const nextQuestion = () => {
  if (questionIndex + 1 < selectedSkill.questions.length) {
    setQuestionIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setAnswerResult(null);
    setError("");
  } else {
    setFinished(true);
    setCompletedSkills((previous) =>
      previous.includes(selectedSkill.name)
        ? previous
        : [...previous, selectedSkill.name]
    );
  }
};

  const backToSkills = () => {
    setSelectedSkill(null);
    setSelectedAnswer(null);
    setFinished(false);
  };

  if (loading) {
  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", mt: 4 }}>
      <Typography textAlign="center">
        Loading practice questions...
      </Typography>
      <LinearProgress sx={{ mt: 2 }} />
    </Box>
  );
}

  if (selectedSkill && finished) {
    const percentage = Math.round(
      (score / selectedSkill.questions.length) * 100
    );

    return (
      <Box sx={{ maxWidth: 1100, mx: "auto" }}>
        <PageHeader
          title="Practice Result"
          subtitle={`${selectedSkill.name} practice completed`}
        />

        <Card sx={{ borderRadius: 3, textAlign: "center", p: 3 }}>
          <Typography variant="h2" sx={{ mb: 1 }}>
            {percentage >= 70 ? "🎉" : "💪"}
          </Typography>

          <Typography variant="h5" fontWeight={700} color="#172554">
            {percentage >= 70 ? "Great work!" : "Keep practising!"}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Your score in {selectedSkill.name}
          </Typography>

          <Typography
            variant="h2"
            fontWeight={800}
            color="#3157c8"
            sx={{ my: 2 }}
          >
            {percentage}%
          </Typography>

          <Typography variant="body1" fontWeight={600}>
            {score} out of {selectedSkill.questions.length} correct answers
          </Typography>

          <LinearProgress
            variant="determinate"
            value={percentage}
            sx={{ mt: 2, height: 10, borderRadius: 5 }}
          />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
            sx={{ mt: 3 }}
          >
            <Button variant="contained" onClick={() => startPractice(selectedSkill)}>
              Practise Again
            </Button>
            <Button variant="outlined" onClick={backToSkills}>
              Explore Other Skills
            </Button>
          </Stack>
        </Card>
      </Box>
    );
  }

  if (selectedSkill) {
    return (
      <Box sx={{ maxWidth: 1100, mx: "auto" }}>
        <PageHeader
          title={`${selectedSkill.icon} ${selectedSkill.name}`}
          subtitle="Choose the correct answer for each question."
        />

        <Card sx={{ borderRadius: 3, mb: 2.5 }}>
        {error && (
  <Alert severity="error" sx={{ mb: 2 }}>
    {error}
  </Alert>
)}
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <Typography fontWeight={700}>
                Question {questionIndex + 1} of {selectedSkill.questions.length}
              </Typography>
              <Chip label={`Score: ${score}`} color="primary" />
            </Stack>

            <LinearProgress
              variant="determinate"
              value={((questionIndex + 1) / selectedSkill.questions.length) * 100}
              sx={{ height: 8, borderRadius: 5, mb: 3 }}
            />

            <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
              {currentQuestion.questionText}
            </Typography>

            <Stack spacing={1.5}>
              {[
  currentQuestion.optionA,
  currentQuestion.optionB,
  currentQuestion.optionC,
  currentQuestion.optionD,
].map((option, index) => {
                const isCorrect =
  answerResult?.correctAnswer === String.fromCharCode(65 + index);
                const isSelected = index === selectedAnswer;

                let borderColor = "#e2e8f0";
                let backgroundColor = "#fff";

                if (selectedAnswer !== null && isCorrect) {
                  borderColor = "#16a34a";
                  backgroundColor = "#f0fdf4";
                } else if (isSelected) {
                  borderColor = "#dc2626";
                  backgroundColor = "#fef2f2";
                }

                return (
                  <Button
                    key={index}
                    fullWidth
                    variant="outlined"
                    disabled={selectedAnswer !== null || checkingAnswer}
                    onClick={() => handleAnswer(index)}
                    sx={{
                      justifyContent: "flex-start",
                      textAlign: "left",
                      textTransform: "none",
                      whiteSpace: "normal",
                      py: 1.5,
                      px: 2,
                      color: "#172554",
                      borderColor,
                      backgroundColor,
                      "&:hover": {
                        backgroundColor,
                        borderColor,
                      },
                    }}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </Button>
                );
              })}
            </Stack>

            {answerResult && (
  <Alert
    severity={answerResult.correct ? "success" : "error"}
    sx={{ mt: 3 }}
  >
    <strong>
      {answerResult.correct
        ? "Correct answer!"
        : "Incorrect answer."}
    </strong>
    <br />
    Correct answer: {answerResult.correctAnswer}
    <br />
    {answerResult.explanation}
  </Alert>
)}

            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              spacing={2}
              sx={{ mt: 3 }}
            >
              <Button onClick={backToSkills} color="inherit">
                Back to Skills
              </Button>

              <Button
                variant="contained"
                disabled={selectedAnswer === null || checkingAnswer || !answerResult}
                onClick={nextQuestion}
              >
                {questionIndex + 1 === selectedSkill.questions.length
                  ? "View Result"
                  : "Next Question"}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1440, mx: "auto", minWidth: 0 }}>
      <PageHeader
        title="Skill Practice"
        subtitle="Improve your technical knowledge and job readiness by practising different skills."
      />

      <Alert severity="info" sx={{ mb: 2.5 }}>
        Select a skill to start a practice quiz. Your quiz results are shown
        immediately. Progress is currently stored only during this session.
      </Alert>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">
                Available skills
              </Typography>
              <Typography variant="h4" fontWeight={800}>
                {skillData.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">
                Completed practices
              </Typography>
              <Typography variant="h4" fontWeight={800}>
                {completedSkills.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {skillData.map((skill) => {
          const completed = completedSkills.includes(skill.name);

          return (
            <Grid item xs={12} sm={6} md={4} key={skill.name}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 2px 8px rgba(15,23,42,0.03)",
                }}
              >
                <CardContent
                  sx={{
                    p: 2.5,
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 2 }}
                  >
                    <Typography variant="h3">{skill.icon}</Typography>
                    {completed && (
                      <Chip
                        label="Completed"
                        color="success"
                        size="small"
                        variant="outlined"
                      />
                    )}
                  </Stack>

                  <Typography variant="h6" fontWeight={700}>
                    {skill.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, mb: 2, flexGrow: 1 }}
                  >
                    {skill.description}
                  </Typography>

                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    50 practice questions
                  </Typography>

                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => startPractice(skill)}
                    sx={{
                      textTransform: "none",
                      fontWeight: 650,
                      boxShadow: "none",
                    }}
                  >
                    {completed ? "Practise Again" : "Start Practice"}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

export default SkillPractice;