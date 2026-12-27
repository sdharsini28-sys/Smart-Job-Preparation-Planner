
import api from "./api";

// Fetch the logged-in user's preparation tasks.
// Returns an empty list when the backend has no tasks yet.
export const getTasks = async () => {
  try {
    const response = await api("/planner/tasks", {
      method: "GET",
    });

    return Array.isArray(response)
      ? response
      : response?.content || [];
  } catch (error) {
    if (error.message?.includes("status 404")) {
      return [];
    }

    throw error;
  }
};

// Fetch the logged-in user's skills.
export const getSkills = async () => {
  try {
    const response = await api("/skills", {
      method: "GET",
    });

    return Array.isArray(response)
      ? response
      : response?.content || [];
  } catch (error) {
    if (error.message?.includes("status 404")) {
      return [];
    }

    throw error;
  }
};

// Readiness is not calculated until real assessment data is available.
export const getReadinessScore = async () => {
  return null;
};
