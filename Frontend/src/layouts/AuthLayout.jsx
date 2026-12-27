import { Box, Paper, Typography } from "@mui/material";

function AuthLayout({ children }) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 1080,
          minHeight: { md: 600 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" },
          overflow: "hidden",
          borderRadius: { xs: 3, md: 4 },
          border: "1px solid #dbe4ef",
          boxShadow: "0 24px 64px rgba(15, 35, 65, 0.12)",
        }}
      >
        <Box
          component="section"
          aria-labelledby="auth-brand-heading"
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            p: { xs: 3, sm: 4, md: 6 },
            color: "#fff",
            background:
              "linear-gradient(145deg, #102a43 0%, #173f68 58%, #1d5c96 100%)",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 48,
              height: 48,
              mb: 4,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              color: "#dbeafe",
              bgcolor: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              fontSize: "1rem",
              fontWeight: 800,
              letterSpacing: "0.04em",
            }}
          >
            SJ
          </Box>
          <Typography
            id="auth-brand-heading"
            component="h1"
            variant="h4"
            sx={{
              maxWidth: 380,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              fontSize: { xs: "1.75rem", sm: "2rem", md: "2.25rem" },
            }}
          >
            Smart Job Preparation Planner
          </Typography>
          <Typography
            sx={{
              mt: 2,
              maxWidth: 390,
              color: "#d8e5f2",
              lineHeight: 1.75,
              fontSize: { xs: "0.95rem", sm: "1rem" },
            }}
          >
            Build a personalized path to your next role with focused
            preparation and meaningful skill development.
          </Typography>
        </Box>

        <Box
          component="section"
          aria-label="Account access"
          sx={{
            minWidth: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: { xs: 2, sm: 4, md: 5 },
            backgroundColor: "#fff",
          }}
        >
          {children}
        </Box>
      </Paper>
    </Box>
  );
}

export default AuthLayout;