import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { formatCurrency } from "../../utils/formatCurrency";

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#a855f7", "#ef4444"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-700 border border-white/10 rounded-xl px-4 py-3 text-sm shadow-xl">
        {label && <p className="text-white/60 mb-1 text-xs">{label}</p>}
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }} className="font-semibold">
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function ChartsSection({ fares = [], routes = [], stops = [] }) {
  // Fare comparison bar data
  const fareBarData = fares.slice(0, 8).map((f) => ({
    name: f.route?.routeNumber || "Route",
    Base: f.baseFare,
    Peak: f.peakFare,
    Max: f.maxFare,
  }));

  // Route status pie data
  const activeCount = routes.filter((r) => r.isActive).length;
  const inactiveCount = routes.filter((r) => !r.isActive).length;
  const pieData = [
    { name: "Active", value: activeCount },
    { name: "Inactive", value: inactiveCount },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Fare Comparison Bar Chart */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-white/70 mb-6">
          Fare Comparison by Route (KES)
        </h3>
        {fareBarData.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={fareBarData}
              margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
              />
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.5)",
                }}
              />
              <Bar dataKey="Base" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Peak" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Max" fill="#a855f7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-40 text-white/30 text-sm">
            No fare data yet
          </div>
        )}
      </div>

      {/* Route Status Pie Chart */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-white/70 mb-6">
          Route Status Overview
        </h3>
        {routes.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.5)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-40 text-white/30 text-sm">
            No route data yet
          </div>
        )}
      </div>

      {/* Summary stats row */}
      <div className="card p-6 lg:col-span-2">
        <h3 className="text-sm font-semibold text-white/70 mb-4">Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Stops", val: stops.length },
            { label: "Active Routes", val: activeCount },
            { label: "Inactive Routes", val: inactiveCount },
            {
              label: "Avg Base Fare",
              val:
                fares.length > 0
                  ? `KES ${Math.round(fares.reduce((a, f) => a + f.baseFare, 0) / fares.length)}`
                  : "—",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-dark-700 rounded-xl p-4 text-center"
            >
              <p className="text-xl font-bold text-white">{s.val}</p>
              <p className="text-xs text-white/40 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ChartsSection;
