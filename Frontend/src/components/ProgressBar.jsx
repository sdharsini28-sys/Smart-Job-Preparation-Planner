import { Box, LinearProgress, Typography } from "@mui/material";

function ProgressBar({ label, value, required }) {
  const numericValue =
    value !== null && value !== undefined && value !== ""
      ? Number(value)
      : 0;
  const progress = Number.isFinite(numericValue)
    ? Math.min(100, Math.max(0, numericValue))
    : 0;

  const numericRequired =
    required !== null && required !== undefined && required !== ""
      ? Number(required)
      : null;
  const requiredValue =
    numericRequired !== null && Number.isFinite(numericRequired)
      ? Math.min(100, Math.max(0, numericRequired))
      : null;

  const accessibleLabel =
    typeof label === "string" && label.trim()
      ? `${label} progress`
      : "Progress";

  return (
    <Box sx={{ mb: 2.5, minWidth: 0 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 1,
          mb: 0.75,
        }}
      >
        {label !== null && label !== undefined && label !== "" && (
          <Typography
            component="span"
            fontWeight={600}
            sx={{ minWidth: 0, overflowWrap: "anywhere" }}
          >
            {label}
          </Typography>
        )}

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ flex: "0 0 auto", fontVariantNumeric: "tabular-nums" }}
        >
          {progress}%
          {requiredValue !== null && ` / ${requiredValue}%`}
        </Typography>
      </Box>

      <LinearProgress
        variant="determinate"
        value={progress}
        aria-label={accessibleLabel}
        aria-valuetext={`${progress}%`}
        sx={{
          height: 9,
          borderRadius: 999,
          bgcolor: "#e2e8f0",
          "& .MuiLinearProgress-bar": {
            borderRadius: 999,
            bgcolor: "#3157c8",
          },
        }}
      />
    </Box>
  );
}

export default ProgressBar;