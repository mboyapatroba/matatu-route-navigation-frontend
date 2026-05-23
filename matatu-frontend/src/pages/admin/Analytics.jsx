import { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import ChartsSection from "../../components/admin/ChartsSection";
import Loader from "../../components/common/Loader";
import { formatCurrency } from "../../utils/formatCurrency";

function Analytics() {
  const {
    stops,
    routes,
    fares,
    fetchStops,
    fetchRoutes,
    fetchFares,
    loadingFares,
  } = useApp();

  useEffect(() => {
    fetchStops({ limit: 200 });
    fetchRoutes({ limit: 200 });
    fetchFares({ limit: 200 });
  }, []);

  const activeRoutes = routes.filter((r) => r.isActive);
  const inactiveRoutes = routes.filter((r) => !r.isActive);
  const avgBase =
    fares.length > 0
      ? Math.round(fares.reduce((a, f) => a + f.baseFare, 0) / fares.length)
      : 0;
  const avgPeak =
    fares.length > 0
      ? Math.round(fares.reduce((a, f) => a + f.peakFare, 0) / fares.length)
      : 0;
  const maxFareRoute =
    fares.length > 0
      ? fares.reduce((a, b) => (a.maxFare > b.maxFare ? a : b))
      : null;

  const statCards = [
    {
      label: "Total Stops",
      value: stops.length,
      icon: "",
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20",
    },
    {
      label: "Active Routes",
      value: activeRoutes.length,
      icon: "",
      color: "text-primary-400",
      bg: "bg-primary-500/10 border-primary-500/20",
    },
    {
      label: "Inactive Routes",
      value: inactiveRoutes.length,
      icon: "",
      color: "text-red-400",
      bg: "bg-red-500/10 border-red-500/20",
    },
    {
      label: "Average Base Fare",
      value: formatCurrency(avgBase),
      icon: "",
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Average Peak Fare",
      value: formatCurrency(avgPeak),
      icon: "",
      color: "text-orange-400",
      bg: "bg-orange-500/10 border-orange-500/20",
    },
    {
      label: "Highest Max Fare Route",
      value: maxFareRoute
        ? `Route ${maxFareRoute.route?.routeNumber || "?"}`
        : "—",
      icon: "",
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/20",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-sm text-white/40 mt-1">
          System-wide statistics and visual summaries
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map((card) => (
          <div key={card.label} className={`card border ${card.bg} p-5`}>
            <div className="text-2xl mb-2">{card.icon}</div>
            <p className={`text-xl font-bold ${card.color}`}>{card.value}</p>
            <p className="text-xs text-white/40 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      {loadingFares ? (
        <Loader text="Loading charts…" />
      ) : (
        <ChartsSection fares={fares} routes={routes} stops={stops} />
      )}

      {/* Fare detail table */}
      {fares.length > 0 && (
        <div className="mt-8 card overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white/70">
              All Fares Detail
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {[
                    "Route #",
                    "From",
                    "To",
                    "Base",
                    "Peak",
                    "Max",
                    "Currency",
                  ].map((h) => (
                    <th key={h} className="table-header text-left">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fares.map((f) => (
                  <tr key={f._id} className="table-row">
                    <td className="table-cell font-mono font-bold text-primary-400">
                      {f.route?.routeNumber}
                    </td>
                    <td className="table-cell text-white/60 text-xs">
                      {f.route?.startStop?.name || "—"}
                    </td>
                    <td className="table-cell text-white/60 text-xs">
                      {f.route?.endStop?.name || "—"}
                    </td>
                    <td className="table-cell text-primary-400 font-semibold">
                      {formatCurrency(f.baseFare, f.currency)}
                    </td>
                    <td className="table-cell text-amber-400 font-semibold">
                      {formatCurrency(f.peakFare, f.currency)}
                    </td>
                    <td className="table-cell text-purple-400 font-semibold">
                      {formatCurrency(f.maxFare, f.currency)}
                    </td>
                    <td className="table-cell text-white/40 font-mono text-xs">
                      {f.currency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Analytics;
