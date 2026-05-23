/**
 * Format a number as currency
 * @param {number} amount
 * @param {string} currency - e.g. 'KES'
 */
export const formatCurrency = (amount, currency = "KES") => {
  if (amount == null) return "—";
  return `${currency} ${Number(amount).toLocaleString("en-KE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Format a number as a short currency label
 */
export const shortCurrency = (amount, currency = "KES") => {
  if (amount == null) return "—";
  return `${currency} ${amount}`;
};
