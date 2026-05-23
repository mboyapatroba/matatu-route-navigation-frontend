import { useState } from "react";
import EmptyState from "../common/EmptyState";
import { formatDate } from "../../utils/helpers";

function RoutesTable({
  routes = [],
  onEdit,
  onDelete,
  onToggle,
  loading = false,
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const filtered = routes.filter(
    (r) =>
      r.routeNumber?.toLowerCase().includes(search.toLowerCase()) ||
      r.startStop?.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.endStop?.name?.toLowerCase().includes(search.toLowerCase()),
  );
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30"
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
          <input
            type="text"
            placeholder="Search routes..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="input-field pl-9 py-2.5 text-xs"
          />
        </div>
        <span className="text-xs text-white/30">{filtered.length} results</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="table-header text-left">Route #</th>
              <th className="table-header text-left">From → To</th>
              <th className="table-header text-left">Stops</th>
              <th className="table-header text-left">Distance</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="py-16">
                  <div className="flex justify-center">
                    <div className="w-6 h-6 rounded-full border-2 border-t-primary-500 border-white/10 animate-spin" />
                  </div>
                </td>
              </tr>
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  <EmptyState icon="🚌" title="No routes found" />
                </td>
              </tr>
            ) : (
              paginated.map((route) => (
                <tr key={route._id} className="table-row">
                  <td className="table-cell">
                    <span className="font-mono font-bold text-primary-400 text-sm">
                      {route.routeNumber}
                    </span>
                  </td>
                  <td className="table-cell">
                    <span className="text-white/80">
                      {route.startStop?.name || "—"}
                    </span>
                    <span className="text-white/30 mx-1.5">→</span>
                    <span className="text-white/80">
                      {route.endStop?.name || "—"}
                    </span>
                  </td>
                  <td className="table-cell text-white/50">
                    {route.stops?.length || 0}
                  </td>
                  <td className="table-cell text-white/50">
                    {route.distanceKm ? `${route.distanceKm} km` : "—"}
                  </td>
                  <td className="table-cell">
                    {route.isActive ? (
                      <span className="badge-active">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        Active
                      </span>
                    ) : (
                      <span className="badge-inactive">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="table-cell text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onToggle(route._id, route.isActive)}
                        className={`p-1.5 rounded-lg transition-all ${route.isActive ? "text-white/40 hover:text-amber-400 hover:bg-amber-500/10" : "text-white/40 hover:text-primary-400 hover:bg-primary-500/10"}`}
                        title={route.isActive ? "Deactivate" : "Activate"}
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
                            d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => onEdit(route)}
                        className="p-1.5 rounded-lg text-white/40 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
                        title="Edit"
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
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => onDelete(route._id, route.routeNumber)}
                        className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
                        title="Delete"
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
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-5 py-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-white/30">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 rounded-lg text-xs bg-white/5 text-white/60 hover:bg-white/10 disabled:opacity-30 transition-all"
            >
              ← Prev
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-lg text-xs bg-white/5 text-white/60 hover:bg-white/10 disabled:opacity-30 transition-all"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default RoutesTable;
