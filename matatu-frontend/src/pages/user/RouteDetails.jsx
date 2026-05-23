import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { routeService } from "../../services/routeService";
import { fareService } from "../../services/fareService";
import RouteMap from "../../components/user/RouteMap";
import FareCard from "../../components/user/FareCard";
import Loader from "../../components/common/Loader";
import CommonButton from "../../components/common/CommonButton";
import { formatCurrency } from "../../utils/formatCurrency";
import { isPeakTime } from "../../utils/helpers";

function RouteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [route, setRoute] = useState(null);
  const [mapData, setMapData] = useState(null);
  const [fare, setFare] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // Fetch route details
        const [routeRes, mapRes] = await Promise.all([
          routeService.getById(id),
          routeService.getWithCoordinates(id),
        ]);
        setRoute(routeRes.data.route);
        setMapData(mapRes.data.route);

        // Try to fetch fare for this route
        try {
          const fareRes = await fareService.getByRoute(id);
          const rawFare = fareRes.data.fare;
          if (rawFare) {
            const isPeak = isPeakTime();
            const amount = isPeak ? rawFare.peakFare : rawFare.baseFare;
            setFare({
              amount,
              currency: rawFare.currency,
              isPeak,
              raw: rawFare,
            });
          }
        } catch {
          // No fare configured — not an error
        }
      } catch (err) {
        console.error("Failed to load route", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) return <Loader fullPage text="Loading route…" />;

  if (!route) {
    return (
      <div className="p-6 text-center">
        <p className="text-white/50 mb-4">Route not found.</p>
        <CommonButton
          text="← Go Back"
          variant="ghost"
          onClick={() => navigate(-1)}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back
      </button>

      {/* Route header */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
            <span className="font-black text-primary-400 text-lg font-mono">
              {route.routeNumber}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              Route {route.routeNumber}
            </h1>
            <p className="text-sm text-white/50 mt-0.5">
              {route.startStop?.name} → {route.endStop?.name}
            </p>
          </div>
        </div>
        {route.isActive ? (
          <span className="badge-active">🟢 Active</span>
        ) : (
          <span className="badge-inactive">🔴 Inactive</span>
        )}
      </div>

      {/* Fare card */}
      {fare && (
        <div className="mb-6">
          <FareCard fare={fare} routeNumber={route.routeNumber} />
          {fare.raw && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                {
                  label: "Base Fare",
                  val: fare.raw.baseFare,
                  color: "text-primary-400",
                },
                {
                  label: "Peak Fare",
                  val: fare.raw.peakFare,
                  color: "text-amber-400",
                },
                {
                  label: "Max Fare",
                  val: fare.raw.maxFare,
                  color: "text-purple-400",
                },
              ].map((f) => (
                <div key={f.label} className="card p-4 text-center">
                  <p className={`text-lg font-bold ${f.color}`}>
                    {formatCurrency(f.val, fare.raw.currency)}
                  </p>
                  <p className="text-xs text-white/40 mt-1">{f.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Map */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-white/60 mb-3 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-primary-500"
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
          Route Map
        </h2>
        <RouteMap stops={mapData?.stops || []} />
      </div>

      {/* Stops list */}
      <div className="card p-5">
        <h2 className="text-sm font-semibold text-white/60 mb-4 flex items-center gap-2">
          <span className="text-primary-500">📍</span>
          All Stops ({route.stops?.length || 0})
        </h2>
        <div className="relative pl-4">
          {/* Vertical line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-primary-500/40 via-primary-500/20 to-transparent" />
          <div className="flex flex-col gap-0">
            {(route.stops || []).map((stop, i) => (
              <div
                key={stop._id || i}
                className="flex items-center gap-3 py-2.5 relative"
              >
                {/* Dot */}
                <div
                  className={`absolute -left-[18px] w-3 h-3 rounded-full border-2 ${
                    i === 0
                      ? "bg-primary-500 border-primary-500"
                      : i === route.stops.length - 1
                        ? "bg-red-500 border-red-500"
                        : "bg-dark-900 border-white/20"
                  }`}
                />
                <div>
                  <p className="text-sm font-medium text-white/80">
                    {stop.name}
                  </p>
                  {stop.area && (
                    <p className="text-xs text-white/30">{stop.area}</p>
                  )}
                </div>
                {i === 0 && (
                  <span className="text-[10px] text-primary-400 bg-primary-500/10 px-2 py-0.5 rounded-full ml-auto">
                    Start
                  </span>
                )}
                {i === route.stops.length - 1 && (
                  <span className="text-[10px] text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full ml-auto">
                    End
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {route.distanceKm > 0 && (
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-sm text-white/40">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
            Total distance:{" "}
            <span className="text-white/70 font-semibold">
              {route.distanceKm} km
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default RouteDetails;
