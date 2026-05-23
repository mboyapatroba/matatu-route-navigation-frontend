import { formatCurrency } from "../../utils/formatCurrency";

/**
 * FareCard — displays fare info for a found route.
 * Props: fare { amount, currency, isPeak }, routeNumber
 */
function FareCard({ fare, routeNumber }) {
  if (!fare) return null;

  return (
    <div
      className={`card p-5 border ${fare.isPeak ? "border-amber-500/20 bg-amber-500/5" : "border-primary-500/20 bg-primary-500/5"}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-1">
            Current Fare · Route {routeNumber}
          </p>
          <p
            className={`text-3xl font-bold ${fare.isPeak ? "text-amber-400" : "text-primary-400"}`}
          >
            {formatCurrency(fare.amount, fare.currency)}
          </p>
        </div>
        <div className="text-4xl">{fare.isPeak ? "Peak-Time" : "Off-Peak"}</div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {fare.isPeak ? (
          <span className="badge-peak text-xs">
            Peak Hour Pricing — 7–9am or 4–7pm
          </span>
        ) : (
          <span className="badge-active text-xs">Normal Hour Pricing</span>
        )}
      </div>
    </div>
  );
}

export default FareCard;
