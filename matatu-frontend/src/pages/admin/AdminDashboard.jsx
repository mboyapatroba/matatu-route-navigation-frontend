import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import DashboardCards from "../../components/admin/DashboardCards";
import ChartsSection from "../../components/admin/ChartsSection";
import Loader from "../../components/common/Loader";
import CommonButton from "../../components/common/CommonButton";

function AdminDashboard() {
  const { user } = useAuth();
  const {
    stops,
    routes,
    fares,
    stats,
    fetchStops,
    fetchRoutes,
    fetchFares,
    loadingStops,
  } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStops();
    fetchRoutes();
    fetchFares();
  }, []);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  // Build stats combining local data
  const enrichedStats = {
    totalStops: stats.totalStops || stops.length,
    totalRoutes: stats.totalRoutes || routes.length,
    totalFares: stats.totalFares || fares.length,
    activeRoutes: routes.filter((r) => r.isActive).length,
  };

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-white/40 mb-1">{greeting} </p>
          <h1 className="text-2xl font-bold text-white">
            {user?.username || "Admin"}&apos;s Dashboard
          </h1>
          <p className="text-sm text-white/40 mt-1">
            {new Date().toLocaleDateString("en-KE", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <CommonButton
            text="+ Add Stop"
            size="sm"
            variant="ghost"
            onClick={() => navigate("/admin/stops")}
          />
          <CommonButton
            text="+ Add Route"
            size="sm"
            variant="ghost"
            onClick={() => navigate("/admin/routes")}
          />
          <CommonButton
            text="+ Add Fare"
            size="sm"
            onClick={() => navigate("/admin/fares")}
          />
        </div>
      </div>

      {/* Stats cards */}
      <div className="mb-8">
        {loadingStops ? (
          <Loader text="Loading stats…" />
        ) : (
          <DashboardCards stats={enrichedStats} />
        )}
      </div>

      {/* Charts */}
      <div className="mb-8">
        <h2 className="text-base font-semibold text-white/70 mb-4">
          Analytics Overview
        </h2>
        <ChartsSection fares={fares} routes={routes} stops={stops} />
      </div>

      {/* Recent stops preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/70">
              Recent Stops
            </h3>
            <button
              onClick={() => navigate("/admin/stops")}
              className="text-xs text-primary-400 hover:text-primary-300 transition-colors"
            >
              View all →
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {stops.slice(0, 5).map((s) => (
              <div
                key={s._id}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-2">
                  <span className="text-primary-500 text-xs"></span>
                  <span className="text-sm text-white/80">{s.name}</span>
                </div>
                <span className="text-xs text-white/30">{s.area || "—"}</span>
              </div>
            ))}
            {stops.length === 0 && (
              <p className="text-sm text-white/30 py-4 text-center">
                No stops yet
              </p>
            )}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/70">
              Recent Routes
            </h3>
            <button
              onClick={() => navigate("/admin/routes")}
              className="text-xs text-primary-400 hover:text-primary-300 transition-colors"
            >
              View all →
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {routes.slice(0, 5).map((r) => (
              <div
                key={r._id}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-primary-400 text-xs bg-primary-500/10 px-2 py-0.5 rounded">
                    {r.routeNumber}
                  </span>
                  <span className="text-sm text-white/60">
                    {r.startStop?.name} → {r.endStop?.name}
                  </span>
                </div>
                {r.isActive ? (
                  <span className="badge-active text-[10px]">Active</span>
                ) : (
                  <span className="badge-inactive text-[10px]">Off</span>
                )}
              </div>
            ))}
            {routes.length === 0 && (
              <p className="text-sm text-white/30 py-4 text-center">
                No routes yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
