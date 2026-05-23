import { useEffect, useState } from "react";
import { stopService } from "../../services/stopService";
import { searchService } from "../../services/searchService";
import SearchForm from "../../components/user/SearchForm";
import RouteCard from "../../components/user/RouteCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { isPeakTime } from "../../utils/helpers";

function SearchRoutes() {
  const [allStops, setAllStops] = useState([]);
  const [results, setResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState({ from: "", to: "" });

  useEffect(() => {
    stopService
      .getAll({ limit: 200 })
      .then(({ data }) => setAllStops(data.stops || []));
  }, []);

  const handleSearch = async (from, to) => {
    setSearching(true);
    setQuery({ from, to });
    try {
      const { data } = await searchService.searchRoute(from, to);
      setResults(data.routes || []);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  };

  const isPeak = isPeakTime();

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Search Routes</h1>
        <p className="text-sm text-white/40 mt-1">
          Find matatu routes between any two stops in Nairobi
        </p>
      </div>

      {/* Peak status banner */}
      <div
        className={`mb-5 px-4 py-3 rounded-xl border text-sm flex items-center gap-2 ${
          isPeak
            ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
            : "bg-primary-500/10 border-primary-500/20 text-primary-400"
        }`}
      >
        {isPeak
          ? " Peak hours active (7–9am or 4–7pm) — higher fares apply"
          : " Off-peak hours — normal fares apply"}
      </div>

      {/* Search form */}
      <div className="card-glass p-6 mb-6">
        <SearchForm
          stops={allStops}
          onSearch={handleSearch}
          loading={searching}
        />
      </div>

      {/* Results */}
      {searching && <Loader text="Searching for routes…" />}

      {!searching && results !== null && (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white/60">
              {results.length > 0
                ? `${results.length} route${results.length !== 1 ? "s" : ""} from "${query.from}" to "${query.to}"`
                : `No routes found`}
            </h2>
            {results.length > 0 && (
              <span className="text-xs text-white/30">
                Click "View Map" on a route to see it on the map
              </span>
            )}
          </div>

          {results.length === 0 ? (
            <EmptyState
              icon="🚌"
              title="No matatu routes found"
              description={`No active routes connect "${query.from}" and "${query.to}". Try other stops.`}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((route) => (
                <RouteCard key={route.routeId} route={route} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Empty initial state */}
      {results === null && !searching && (
        <EmptyState
          icon=""
          title="Search for a route"
          description="Select your departure and destination stop above to find available matatu routes and fares."
        />
      )}
    </div>
  );
}

export default SearchRoutes;
