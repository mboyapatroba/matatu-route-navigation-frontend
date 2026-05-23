// Local Storage Helper Functions

export const setAccessToken = (token) =>
  localStorage.setItem("accessToken", token);
export const getAccessToken = () => localStorage.getItem("accessToken");
export const removeAccessToken = () => localStorage.removeItem("accessToken");

export const setRefreshToken = (token) =>
  localStorage.setItem("refreshToken", token);
export const getRefreshToken = () => localStorage.getItem("refreshToken");
export const removeRefreshToken = () => localStorage.removeItem("refreshToken");

export const setUserRole = (role) => localStorage.setItem("userRole", role);
export const getUserRole = () => localStorage.getItem("userRole");
export const removeUserRole = () => localStorage.removeItem("userRole");

export const setUserData = (user) =>
  localStorage.setItem("userData", JSON.stringify(user));
export const getUserData = () => {
  const data = localStorage.getItem("userData");
  return data ? JSON.parse(data) : null;
};
export const removeUserData = () => localStorage.removeItem("userData");

export const clearAuthStorage = () => {
  removeAccessToken();
  removeRefreshToken();
  removeUserRole();
  removeUserData();
};
