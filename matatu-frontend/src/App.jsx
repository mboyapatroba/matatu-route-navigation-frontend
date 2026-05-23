import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";

// Layout
import AppLayout from "./layouts/AppLayout";

// Common
import ProtectedRoute from "./components/common/ProtectedRoute";

// Auth pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStops from "./pages/admin/ManageStops";
import ManageRoutes from "./pages/admin/ManageRoutes";
import ManageFares from "./pages/admin/ManageFares";
import Analytics from "./pages/admin/Analytics";

// User pages
import UserDashboard from "./pages/user/UserDashboard";
import SearchRoutes from "./pages/user/SearchRoutes";
import RouteDetails from "./pages/user/RouteDetails";

// 404
import NotFound from "./pages/NotFound";
// import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Root redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* ── ADMIN ROUTES ── */}
            <Route
              element={
                <ProtectedRoute requiredRole="admin">
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/stops" element={<ManageStops />} />
              <Route path="/admin/routes" element={<ManageRoutes />} />
              <Route path="/admin/fares" element={<ManageFares />} />
              <Route path="/admin/analytics" element={<Analytics />} />
            </Route>

            {/* ── USER ROUTES ── */}
            <Route
              element={
                <ProtectedRoute requiredRole="user">
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/user/dashboard" element={<UserDashboard />} />
              <Route path="/user/search" element={<SearchRoutes />} />
              <Route path="/user/route/:id" element={<RouteDetails />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
