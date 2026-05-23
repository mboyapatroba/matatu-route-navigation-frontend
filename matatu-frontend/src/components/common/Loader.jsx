/**
 * Loader — full-page or inline spinner
 * Props: fullPage (bool), size ('sm'|'md'|'lg'), text
 */
function Loader({ fullPage = false, size = "md", text = "" }) {
  const sizes = { sm: "h-5 w-5", md: "h-8 w-8", lg: "h-12 w-12" };

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <div
          className={`${sizes[size]} rounded-full border-2 border-white/10`}
        />
        <div
          className={`${sizes[size]} rounded-full border-2 border-t-primary-500 border-r-primary-500/30 border-b-transparent border-l-transparent animate-spin absolute inset-0`}
        />
      </div>
      {text && <p className="text-sm text-white/40 animate-pulse">{text}</p>}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/80 backdrop-blur-sm">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-16">{spinner}</div>
  );
}

export default Loader;
