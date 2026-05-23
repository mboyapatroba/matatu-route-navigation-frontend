import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";
import { stopService } from "../../services/stopService";
import { searchService } from "../../services/searchService";
import SearchForm from "../../components/user/SearchForm";
import RouteCard from "../../components/user/RouteCard";
import RouteMap from "../../components/user/RouteMap";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { isPeakTime } from "../../utils/helpers";

function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [allStops, setAllStops] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentSearches") || "[]");
    } catch {
      return [];
    }
  });
  const [previewStops, setPreviewStops] = useState([]);

  useEffect(() => {
    stopService
      .getAll({ limit: 200 })
      .then(({ data }) => setAllStops(data.stops || []));
  }, []);

  const handleSearch = async (from, to) => {
    setSearching(true);
    setSearchResults(null);
    try {
      const { data } = await searchService.searchRoute(from, to);
      setSearchResults(data.routes || []);
      // Save to recent searches
      const entry = { from, to, time: new Date().toISOString() };
      const updated = [
        entry,
        ...recentSearches.filter((r) => !(r.from === from && r.to === to)),
      ].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
      // Show first result on mini-map
      if (data.routes?.[0]?.stops) setPreviewStops(data.routes[0].stops);
    } catch (err) {
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const isPeak = isPeakTime();
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-sm text-white/40 mb-1">{greeting} </p>
            <h1 className="text-2xl font-bold text-white">
              Hey, {user?.username || "Traveller"}!
            </h1>
            <p className="text-sm text-white/40 mt-1">
              Where are you heading today?
            </p>
          </div>
          {/* Peak indicator */}
          <div
            className={`px-4 py-2 rounded-xl border text-sm font-semibold flex items-center gap-2 ${
              isPeak
                ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                : "bg-primary-500/10 border-primary-500/20 text-primary-400"
            }`}
          >
            {isPeak ? " Peak Hours" : " Off-Peak"}
            <span className="text-xs font-normal opacity-70">
              {isPeak ? "Higher fares apply" : "Normal fares apply"}
            </span>
          </div>
        </div>
      </div>

      {/* Search box */}
      <div className="card-glass p-6 mb-6">
        <h2 className="text-sm font-semibold text-white/60 mb-4 flex items-center gap-2">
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
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          Search Routes
        </h2>
        <SearchForm
          stops={allStops}
          onSearch={handleSearch}
          loading={searching}
        />
      </div>

      {/* Search results */}
      {searching && <Loader text="Searching routes…" />}

      {!searching && searchResults !== null && (
        <div className="mb-6 animate-fade-in">
          <h2 className="text-sm font-semibold text-white/60 mb-3">
            {searchResults.length > 0
              ? `${searchResults.length} route${searchResults.length !== 1 ? "s" : ""} found`
              : "No routes found"}
          </h2>

          {searchResults.length === 0 ? (
            <EmptyState
              icon="🚌"
              title="No routes found"
              description="Try different stops or check if both stops are on the same route."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {searchResults.map((route) => (
                <RouteCard key={route.routeId} route={route} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Map preview (shows first result or empty) */}
      {previewStops.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-white/60 mb-3">
            Route Preview
          </h2>
          <RouteMap stops={previewStops} />
        </div>
      )}

      {/* Recent searches */}
      {recentSearches.length > 0 && searchResults === null && (
        <div>
          <h2 className="text-sm font-semibold text-white/60 mb-3">
            Recent Searches
          </h2>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSearch(s.from, s.to)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-dark-700 border border-white/5 hover:border-primary-500/30 text-sm text-white/60 hover:text-white transition-all"
              >
                <span className="text-primary-500 text-xs"></span>
                <span>{s.from}</span>
                <span className="text-white/20">→</span>
                <span>{s.to}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;
