import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import Order from "./pages/Order";
import OrderSuccess1 from "./pages/OrderSuccess1";
import OrderSuccess2 from "./pages/OrderSuccess2";
import NotFound from "./pages/NotFound";

// Admin / Manager pages
import ConfigManager from "./components/Management/ConfigManager";
import LookupManager from "./components/Management/LookupManager";
import ManagementReports from "./components/Reports/ManagementReports";

import { AuthProvider, useAuth } from "./context/AuthContext";

// Protected route wrapper
const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Login />; // not logged in
  if (roles && !roles.includes(user.email.toLowerCase())) return <NotFound />; // unauthorized
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Order flow */}
          <Route path="/order" element={<Order />} />
          <Route path="/order-success" element={<OrderSuccess1 />} />
          <Route path="/order-success-online" element={<OrderSuccess2 />} />

          {/* Admin route */}
          <Route
            path="/config"
            element={
              <ProtectedRoute roles={["admin@example.com"]}>
                <ConfigManager />
              </ProtectedRoute>
            }
          />

          {/* Manager routes */}
          <Route
            path="/lookup"
            element={
              <ProtectedRoute roles={["manager@example.com"]}>
                <LookupManager />
              </ProtectedRoute>
            }
          />
          <Route
            path="/management-reports"
            element={
              <ProtectedRoute roles={["manager@example.com"]}>
                <ManagementReports />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
