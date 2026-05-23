import { useNavigate } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency";
import { isPeakTime } from "../../utils/helpers";
import CommonButton from "../common/CommonButton";

/**
 * RouteCard — displays a single route result card.
 * Props: route { routeId, routeNumber, stops, fare { amount, currency, isPeak }, distanceKm }
 */
function RouteCard({ route }) {
  const navigate = useNavigate();
  const peakNow = isPeakTime();

  return (
    <div className="card p-5 animate-slide-up hover:border-primary-500/20 transition-all duration-300 group">
      {/* Header row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
            <span className="text-primary-400 font-black text-sm font-mono">
              {route.routeNumber}
            </span>
          </div>
          <div>
            <p className="font-semibold text-white text-sm">
              Route {route.routeNumber}
            </p>
            <p className="text-xs text-white/40">
              {route.stops?.length || 0} stops
            </p>
          </div>
        </div>

        {/* Fare badge */}
        <div className="text-right">
          <p className="text-xl font-bold text-primary-400">
            {formatCurrency(route.fare?.amount, route.fare?.currency)}
          </p>
          {route.fare?.isPeak ? (
            <span className="badge-peak text-[10px]"> Peak</span>
          ) : (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-primary-500/10 text-primary-400/70">
              Normal
            </span>
          )}
        </div>
      </div>

      {/* Stops preview */}
      {route.stops?.length > 0 && (
        <div className="flex items-center gap-2 mb-4 overflow-hidden">
          <span className="text-xs text-white/60 bg-dark-700 px-2.5 py-1 rounded-lg shrink-0">
            {route.stops[0]?.name}
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-primary-500/30 to-transparent relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] text-white/25 bg-dark-900 px-1">
                {route.stops.length > 2
                  ? `+${route.stops.length - 2} stops`
                  : ""}
              </span>
            </div>
          </div>
          <span className="text-xs text-white/60 bg-dark-700 px-2.5 py-1 rounded-lg shrink-0">
            {route.stops[route.stops.length - 1]?.name}
          </span>
        </div>
      )}

      {/* Footer row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-white/30">
          {route.distanceKm > 0 && (
            <span className="flex items-center gap-1">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              {route.distanceKm} km
            </span>
          )}
        </div>

        <CommonButton
          text="View Map"
          size="sm"
          variant="outline"
          onClick={() => navigate(`/user/route/${route.routeId}`)}
        />
      </div>
    </div>
  );
}

export default RouteCard;
