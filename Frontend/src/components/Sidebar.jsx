import { useState } from "react";
import {
  Box,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CodeIcon from "@mui/icons-material/Code";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PersonIcon from "@mui/icons-material/Person";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WorkIcon from "@mui/icons-material/Work";
import { NavLink } from "react-router-dom";

const drawerWidth = 256;

const navigationGroups = [
  {
    label: "Workspace",
    items: [
      { label: "Dashboard", path: "/dashboard", icon: MenuBookIcon },
      { label: "Profile", path: "/profile", icon: PersonIcon },
    ],
  },
  {
    label: "Career Preparation",
    items: [
      { label: "Target Job", path: "/job", icon: WorkIcon },
      { label: "Job Description", path: "/job-description", icon: WorkIcon },
      { label: "Skill Assessment", path: "/assessment", icon: MenuBookIcon },
      {
        label: "Assessment Results",
        path: "/assessment/result",
        icon: EmojiEventsIcon,
      },
      { label: "Skill Gap Analysis", path: "/skills", icon: TrendingUpIcon },
      { label: "Preparation Plan", path: "/planner", icon: MenuBookIcon },
      { label: "Daily Tasks", path: "/planner/daily", icon: CalendarTodayIcon },
    ],
  },
  {
    label: "Practice & Progress",
    items: [
      { label: "Progress Tracking", path: "/progress", icon: TrendingUpIcon },
      { label: "Skill Practice", path: "/dsa", icon: CodeIcon },
      { label: "Mock Interview", path: "/interview", icon: PersonIcon },
    ],
  },
];

function Sidebar() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => setMobileOpen(false);

  const drawerContent = (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{ py: 2, overflowY: "auto" }}
    >
      {navigationGroups.map((group) => (
        <Box key={group.label} sx={{ mb: 2 }}>
          <Typography
            component="h2"
            variant="overline"
            sx={{
              display: "block",
              px: 2.5,
              mb: 0.5,
              color: "#64748b",
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            {group.label}
          </Typography>
          <List disablePadding>
            {group.items.map(({ label, path, icon: Icon }) => (
              <ListItemButton
                key={path}
                component={NavLink}
                to={path}
                end
                onClick={closeMobileMenu}
                sx={{
                  mx: 1.25,
                  my: 0.35,
                  minHeight: 42,
                  px: 1.5,
                  borderRadius: 1.5,
                  color: "#475569",
                  "& .MuiListItemIcon-root": {
                    minWidth: 36,
                    color: "inherit",
                  },
                  "&:hover": {
                    bgcolor: "#f1f5f9",
                    color: "#1d4ed8",
                  },
                  "&.active": {
                    bgcolor: "#eff6ff",
                    color: "#1d4ed8",
                    fontWeight: 700,
                  },
                  "&.active .MuiListItemIcon-root": {
                    color: "#1d4ed8",
                  },
                }}
              >
                <ListItemIcon>
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Box>
      ))}
    </Box>
  );

  return (
    <>
      <Drawer
        variant={isDesktop ? "permanent" : "temporary"}
        open={isDesktop || mobileOpen}
        onClose={closeMobileMenu}
        ModalProps={{ keepMounted: true }}
        sx={{
          width: isDesktop ? drawerWidth : undefined,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            top: { xs: 60, sm: 64 },
            height: { xs: "calc(100% - 60px)", sm: "calc(100% - 64px)" },
            borderRight: "1px solid #e2e8f0",
            bgcolor: "#fff",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {!isDesktop && (
        <Button
          variant="contained"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          sx={{
            position: "fixed",
            right: 16,
            bottom: 16,
            zIndex: theme.zIndex.drawer + 1,
            minWidth: 0,
            px: 2,
            borderRadius: 2,
            bgcolor: "#1d4ed8",
            textTransform: "none",
            fontWeight: 700,
            boxShadow: "0 4px 14px rgba(29, 78, 216, 0.25)",
            "&:hover": { bgcolor: "#1e40af" },
          }}
        >
          {mobileOpen ? "Close menu" : "Menu"}
        </Button>
      )}
    </>
  );
}

export default Sidebar;
