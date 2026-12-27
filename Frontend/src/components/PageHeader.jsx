import { Box, Typography } from "@mui/material";

function PageHeader({ title, subtitle, breadcrumbs, actions }) {
  return (
    <Box
      component="header"
      sx={{
        mb: { xs: 2.5, sm: 3 },
        pb: { xs: 2, sm: 2.5 },
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      {breadcrumbs && (
        <Box sx={{ mb: 1, color: "#64748b", fontSize: "0.875rem" }}>
          {breadcrumbs}
        </Box>
      )}

      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: { xs: 1.5, sm: 2 },
        }}
      >
        <Box sx={{ minWidth: 0, flex: "1 1 auto" }}>
          {title && (
            <Typography
              component="h1"
              variant="h4"
              sx={{
                color: "#172554",
                fontSize: { xs: "1.6rem", sm: "1.875rem", md: "2.125rem" },
                fontWeight: 750,
                letterSpacing: "-0.03em",
                lineHeight: 1.2,
                overflowWrap: "anywhere",
              }}
            >
              {title}
            </Typography>
          )}
          {subtitle && (
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mt: 0.75,
                maxWidth: 760,
                lineHeight: 1.65,
                overflowWrap: "anywhere",
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        {actions && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: { xs: "flex-start", sm: "flex-end" },
              flexWrap: "wrap",
              gap: 1,
              flex: "0 0 auto",
            }}
          >
            {actions}
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default PageHeader;