import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Typography,
} from "@mui/material";

function SkillCard({ skill }) {
  const skillName =
    typeof skill?.name === "string" ? skill.name : "";
  const currentLevel =
    skill?.level !== null &&
    skill?.level !== undefined &&
    skill?.level !== ""
      ? Number(skill.level)
      : null;
  const hasCurrentLevel =
    currentLevel !== null && Number.isFinite(currentLevel);
  const progressValue = hasCurrentLevel
    ? Math.min(100, Math.max(0, currentLevel))
    : 0;
  const requiredLevel =
    skill?.required !== null &&
    skill?.required !== undefined &&
    skill?.required !== ""
      ? Number(skill.required)
      : null;
  const hasRequiredLevel =
    requiredLevel !== null && Number.isFinite(requiredLevel);
  const status =
    typeof skill?.status === "string" ? skill.status.trim() : "";
  const statusColor =
    status === "Ready" || status === "Good"
      ? "success"
      : status
        ? "warning"
        : "default";

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        bgcolor: "#fff",
        boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, sm: 2.5 },
          "&:last-child": { pb: { xs: 2, sm: 2.5 } },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 1.5,
            mb: 1.5,
          }}
        >
          {skillName && (
            <Typography
              component="h2"
              variant="subtitle1"
              sx={{
                minWidth: 0,
                color: "#172554",
                fontWeight: 700,
                lineHeight: 1.35,
                overflowWrap: "anywhere",
              }}
            >
              {skillName}
            </Typography>
          )}

          {status && (
            <Chip
              size="small"
              label={status}
              color={statusColor}
              sx={{
                flex: "0 0 auto",
                maxWidth: "50%",
                fontWeight: 600,
                "& .MuiChip-label": {
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                },
              }}
            />
          )}
        </Box>

        {hasCurrentLevel && (
          <Box sx={{ mb: hasRequiredLevel ? 1.5 : 0 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 1,
                mb: 0.75,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Current Level
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#334155",
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {currentLevel}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progressValue}
              aria-label={skillName ? `${skillName} current level` : "Current skill level"}
              aria-valuetext={`${currentLevel}%`}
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
          </Box>
        )}

        {hasRequiredLevel && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ overflowWrap: "anywhere" }}
          >
            Required Level:{" "}
            <Box
              component="span"
              sx={{ color: "#334155", fontWeight: 600 }}
            >
              {requiredLevel}%
            </Box>
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default SkillCard;