/**
 * EmptyState — displayed when a list is empty or a search has no results.
 * Props: icon (emoji or svg), title, description, action (ReactNode)
 */
function EmptyState({
  icon = "🔍",
  title = "Nothing here yet",
  description = "",
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="text-5xl mb-4 opacity-60">{icon}</div>
      <h3 className="text-base font-semibold text-white/70 mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-white/40 max-w-xs">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export default EmptyState;
