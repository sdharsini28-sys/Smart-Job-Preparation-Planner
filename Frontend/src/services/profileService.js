
import api from "./api";

// Get the logged-in user's profile
export const getMyProfile = async () => {
  return await api("/profile/me", {
    method: "GET",
  });
};

// Update the logged-in user's profile
export const updateMyProfile = async (profileData) => {
  return await api("/profile/me", {
    method: "PUT",
    body: JSON.stringify(profileData),
  });
};
