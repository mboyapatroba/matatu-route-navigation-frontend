/**
 * Decode a JWT payload (no verification — just decode)
 */
export const decodeJwt = (token) => {
  try {
    const base64 = token.split(".")[1];
    const json = atob(base64.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch {
    return null;
  }
};

/**
 * Check if a JWT token is expired
 */
export const isTokenExpired = (token) => {
  const payload = decodeJwt(token);
  if (!payload || !payload.exp) return true;
  return Date.now() >= payload.exp * 1000;
};

/**
 * Truncate a string to a max length
 */
export const truncate = (str, max = 30) => {
  if (!str) return "";
  return str.length > max ? `${str.slice(0, max)}…` : str;
};

/**
 * Format a date string to a readable format
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

/**
 * Get initials from a name
 */
export const getInitials = (name = "") => {
  return name
    .split(" ")
    .map((w) => w[0]?.toUpperCase() || "")
    .slice(0, 2)
    .join("");
};

/**
 * Determine current peak status based on time
 */
export const isPeakTime = () => {
  const hour = new Date().getHours();
  return (hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 19);
};
