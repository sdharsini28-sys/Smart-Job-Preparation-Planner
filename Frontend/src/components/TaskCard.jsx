import {
  Box,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Typography,
} from "@mui/material";

function getDisplayValue(value) {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return "";
}

function TaskCard({ task }) {
  const title = getDisplayValue(task?.title);
  const description = getDisplayValue(task?.description);
  const category = getDisplayValue(task?.category);
  const duration = getDisplayValue(task?.duration);
  const priority = getDisplayValue(task?.priority);
  const deadline = getDisplayValue(task?.deadline);
  const isCompleted = task?.completed === true;
  const normalizedPriority = priority.toLowerCase();
  const priorityStyles =
    normalizedPriority === "high"
      ? { color: "#b42318", bgcolor: "#fef3f2", borderColor: "#fecdca" }
      : normalizedPriority === "medium"
        ? { color: "#9a6700", bgcolor: "#fffaeb", borderColor: "#fedf89" }
        : normalizedPriority === "low"
          ? { color: "#475569", bgcolor: "#f1f5f9", borderColor: "#cbd5e1" }
          : { color: "#475569", bgcolor: "#f8fafc", borderColor: "#e2e8f0" };

  return (
    <Card
      elevation={0}
      sx={{
        mb: 1.5,
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        bgcolor: "#fff",
        boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          alignItems: "flex-start",
          gap: { xs: 1, sm: 1.5 },
          p: { xs: 1.75, sm: 2 },
          "&:last-child": { pb: { xs: 1.75, sm: 2 } },
        }}
      >
        <Checkbox
          checked={isCompleted}
          readOnly
          disableRipple
          inputProps={{
            "aria-label": title
              ? `${title} ${isCompleted ? "completed" : "not completed"}`
              : `Task ${isCompleted ? "completed" : "not completed"}`,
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
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              flexDirection: { xs: "column", sm: "row" },
              gap: 1,
            }}
          >
            {title && (
              <Typography
                component="h3"
                variant="subtitle1"
                sx={{
                  minWidth: 0,
                  color: "#172554",
                  fontWeight: 650,
                  lineHeight: 1.4,
                  textDecoration: isCompleted ? "line-through" : "none",
                  overflowWrap: "anywhere",
                }}
              >
                {title}
              </Typography>
            )}

            <Chip
              size="small"
              label={isCompleted ? "Completed" : "Pending"}
              sx={{
                flex: "0 0 auto",
                color: isCompleted ? "#166534" : "#475569",
                bgcolor: isCompleted ? "#f0fdf4" : "#f1f5f9",
                border: `1px solid ${isCompleted ? "#bbf7d0" : "#e2e8f0"}`,
                fontWeight: 600,
              }}
            />
          </Box>

          {description && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5, lineHeight: 1.6, overflowWrap: "anywhere" }}
            >
              {description}
            </Typography>
          )}

          {(category || duration || priority || deadline) && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 0.75,
                mt: 1.25,
              }}
            >
              {category && (
                <Chip
                  label={category}
                  size="small"
                  variant="outlined"
                  sx={{
                    color: "#334155",
                    borderColor: "#cbd5e1",
                    fontWeight: 500,
                  }}
                />
              )}
              {priority && (
                <Chip
                  label={`${priority} priority`}
                  size="small"
                  sx={{
                    color: priorityStyles.color,
                    bgcolor: priorityStyles.bgcolor,
                    border: `1px solid ${priorityStyles.borderColor}`,
                    fontWeight: 600,
                  }}
                />
              )}
              {duration && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ px: 0.5 }}
                >
                  {duration}
                </Typography>
              )}
              {deadline && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ overflowWrap: "anywhere" }}
                >
                  Due: {deadline}
                </Typography>
              )}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default TaskCard;
