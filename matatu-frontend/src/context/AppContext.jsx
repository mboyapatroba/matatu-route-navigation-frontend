import { createContext, useContext, useState, useCallback } from "react";
import { stopService } from "../services/stopService";
import { routeService } from "../services/routeService";
import { fareService } from "../services/fareService";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [stops, setStops] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [fares, setFares] = useState([]);
  const [stats, setStats] = useState({
    totalStops: 0,
    totalRoutes: 0,
    totalFares: 0,
    activeRoutes: 0,
  });
  const [loadingStops, setLoadingStops] = useState(false);
  const [loadingRoutes, setLoadingRoutes] = useState(false);
  const [loadingFares, setLoadingFares] = useState(false);

  const fetchStops = useCallback(async (params = {}) => {
    setLoadingStops(true);
    try {
      const { data } = await stopService.getAll({ limit: 100, ...params });
      setStops(data.stops || []);
      setStats((prev) => ({ ...prev, totalStops: data.totalStops || 0 }));
      return data;
    } catch (err) {
      console.error("Failed to fetch stops", err);
    } finally {
      setLoadingStops(false);
    }
  }, []);

  const fetchRoutes = useCallback(async (params = {}) => {
    setLoadingRoutes(true);
    try {
      const { data } = await routeService.getAll({ limit: 100, ...params });
      setRoutes(data.routes || []);
      setStats((prev) => ({
        ...prev,
        totalRoutes: data.totalActiveRoutes || 0,
        activeRoutes: data.totalActiveRoutes || 0,
      }));
      return data;
    } catch (err) {
      console.error("Failed to fetch routes", err);
    } finally {
      setLoadingRoutes(false);
    }
  }, []);

  const fetchFares = useCallback(async (params = {}) => {
    setLoadingFares(true);
    try {
      const { data } = await fareService.getAll({ limit: 100, ...params });
      setFares(data.fares || []);
      setStats((prev) => ({ ...prev, totalFares: data.totalFares || 0 }));
      return data;
    } catch (err) {
      console.error("Failed to fetch fares", err);
    } finally {
      setLoadingFares(false);
    }
  }, []);

  const value = {
    stops,
    setStops,
    fetchStops,
    loadingStops,
    routes,
    setRoutes,
    fetchRoutes,
    loadingRoutes,
    fares,
    setFares,
    fetchFares,
    loadingFares,
    stats,
    setStats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
