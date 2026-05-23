/**
 * CommonButton — reusable button with loading state, hover effects, and variants.
 * Props: type, text, loading, disabled, onClick, variant ('primary' | 'danger' | 'ghost' | 'outline')
 */
function CommonButton({
  type = "button",
  text = "Submit",
  loading = false,
  disabled = false,
  onClick,
  variant = "primary",
  className = "",
  fullWidth = false,
  size = "md",
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900 disabled:opacity-50 disabled:cursor-not-allowed select-none";

  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-5 py-3 text-sm",
    lg: "px-7 py-4 text-base",
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white shadow-lg shadow-primary-900/40 focus:ring-primary-500 active:scale-95",
    danger:
      "bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white shadow-lg shadow-red-900/40 focus:ring-red-500 active:scale-95",
    ghost:
      "bg-white/5 hover:bg-white/10 text-white/80 hover:text-white focus:ring-white/20 active:scale-95",
    outline:
      "bg-transparent border border-primary-500/40 hover:border-primary-500 text-primary-400 hover:text-primary-300 focus:ring-primary-500 active:scale-95",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`
        ${base}
        ${sizes[size] || sizes.md}
        ${variants[variant] || variants.primary}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      )}
      {text}
    </button>
  );
}

export default CommonButton;
