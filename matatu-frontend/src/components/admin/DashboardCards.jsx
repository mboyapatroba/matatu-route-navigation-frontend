/**
 * DashboardCards — summary stat cards for the admin dashboard.
 * Props: stats { totalStops, totalRoutes, totalFares, activeRoutes }
 */
function DashboardCards({ stats = {} }) {
  const cards = [
    {
      label: "Total Stops",
      value: stats.totalStops ?? "—",
      icon: "",
      color: "from-blue-600/20 to-blue-800/10",
      border: "border-blue-500/20",
      text: "text-blue-400",
    },
    {
      label: "Active Routes",
      value: stats.activeRoutes ?? "—",
      icon: "",
      color: "from-primary-600/20 to-primary-800/10",
      border: "border-primary-500/20",
      text: "text-primary-400",
    },
    {
      label: "Total Fares",
      value: stats.totalFares ?? "—",
      icon: "",
      color: "from-amber-600/20 to-amber-800/10",
      border: "border-amber-500/20",
      text: "text-amber-400",
    },
    {
      label: "Total Routes",
      value: stats.totalRoutes ?? "—",
      icon: "",
      color: "from-purple-600/20 to-purple-800/10",
      border: "border-purple-500/20",
      text: "text-purple-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`card bg-gradient-to-br ${card.color} border ${card.border} p-5 animate-slide-up`}
        >
          <div className="text-2xl mb-3">{card.icon}</div>
          <p className={`text-2xl font-bold ${card.text}`}>{card.value}</p>
          <p className="text-xs text-white/40 mt-1 font-medium">{card.label}</p>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
