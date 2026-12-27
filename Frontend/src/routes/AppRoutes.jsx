import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Profile from "../pages/profile/Profile";

import TargetJob from "../pages/job/TargetJob";
import JobDescription from "../pages/job/JobDescription";

import SkillAssessment from "../pages/assessment/SkillAssessment";
import AssessmentResult from "../pages/assessment/AssessmentResult";

import SkillGap from "../pages/skills/SkillGap";

import PreparationPlan from "../pages/planner/PreparationPlan";
import DailyTasks from "../pages/planner/DailyTasks";

import Progress from "../pages/progress/Progress";
import DSAPractice from "../pages/dsa/DSAPractice";
import MockInterview from "../pages/interview/MockInterview";
import Settings from "../pages/settings/Settings";

import ProtectedRoute from "../components/ProtectedRoute";

function AuthEntry({ children }) {
  const { isLoggedIn } = useAuth();

  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <AuthLayout>
      {children}
    </AuthLayout>
  );
}

function PrivatePage({ children }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AuthEntry>
            <Login />
          </AuthEntry>
        }
      />

      {/* Authentication */}
      <Route
        path="/login"
        element={
          <AuthEntry>
            <Login />
          </AuthEntry>
        }
      />

      <Route
        path="/register"
        element={
          <AuthEntry>
            <Register />
          </AuthEntry>
        }
      />

      {/* Main Application */}
      <Route
        path="/dashboard"
        element={
          <PrivatePage>
            <Dashboard />
          </PrivatePage>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivatePage>
            <Profile />
          </PrivatePage>
        }
      />

      <Route
        path="/job"
        element={
          <PrivatePage>
            <TargetJob />
          </PrivatePage>
        }
      />

      <Route
        path="/job-description"
        element={
          <PrivatePage>
            <JobDescription />
          </PrivatePage>
        }
      />

      <Route
        path="/assessment"
        element={
          <PrivatePage>
            <SkillAssessment />
          </PrivatePage>
        }
      />

      <Route
        path="/assessment/result"
        element={
          <PrivatePage>
            <AssessmentResult />
          </PrivatePage>
        }
      />

      <Route
        path="/skills"
        element={
          <PrivatePage>
            <SkillGap />
          </PrivatePage>
        }
      />

      <Route
        path="/planner"
        element={
          <PrivatePage>
            <PreparationPlan />
          </PrivatePage>
        }
      />

      <Route
        path="/planner/daily"
        element={
          <PrivatePage>
            <DailyTasks />
          </PrivatePage>
        }
      />

     

      <Route
        path="/progress"
        element={
          <PrivatePage>
            <Progress />
          </PrivatePage>
        }
      />

      <Route
        path="/dsa"
        element={
          <PrivatePage>
            <DSAPractice />
          </PrivatePage>
        }
      />

      <Route
        path="/interview"
        element={
          <PrivatePage>
            <MockInterview />
          </PrivatePage>
        }
      />

      <Route
        path="/settings"
        element={
          <PrivatePage>
            <Settings />
          </PrivatePage>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;