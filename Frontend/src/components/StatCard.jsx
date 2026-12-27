import { Card, CardContent, Typography, Box } from "@mui/material";

function StatCard({ title, value, subtitle, icon }) {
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
            minWidth: 0,
          }}
        >
          <Box sx={{ minWidth: 0, flex: "1 1 auto" }}>
            {title !== null && title !== undefined && title !== "" && (
              <Typography
                component="h2"
                color="text.secondary"
                variant="body2"
                sx={{ fontWeight: 600, overflowWrap: "anywhere" }}
              >
                {title}
              </Typography>
            )}

            {value !== null && value !== undefined && value !== "" && (
              <Typography
                variant="h4"
                component="p"
                sx={{
                  mt: 1,
                  color: "#172554",
                  fontWeight: 750,
                  lineHeight: 1.2,
                  overflowWrap: "anywhere",
                  fontSize: {
                    xs: "1.6rem",
                    sm: "1.8rem",
                    md: "2rem",
                  },
                }}
              >
                {value}
              </Typography>
            )}

            {subtitle !== null &&
              subtitle !== undefined &&
              subtitle !== "" && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    display: "block",
                    mt: 0.5,
                    lineHeight: 1.5,
                    overflowWrap: "anywhere",
                  }}
                >
                  {subtitle}
                </Typography>
              )}
          </Box>

          {icon && (
            <Box
              aria-hidden="true"
              sx={{
                flex: "0 0 auto",
                display: "grid",
                placeItems: "center",
                width: { xs: 38, sm: 42 },
                height: { xs: 38, sm: 42 },
                borderRadius: 2,
                color: "#3157c8",
                bgcolor: "#eff6ff",
                "& svg": { fontSize: { xs: 20, sm: 22 } },
              }}
            >
              {icon}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default StatCard;