import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import ChefMenu from "./components/ChefMenu";
import ClientLogin from "./components/ClientLogin";
import ClientRegister from "./components/ClientRegister";
import ClientMenu from "./components/ClientMenu";
import GuestMenu from "./components/GuestMenu";
import Cart from "./components/Cart";
// import Checkout from "./components/Checkout"; // Не используется в текущей версии
import RealCheckout from "./components/RealCheckout";
import OrderConfirmation from "./components/OrderConfirmation";
import ClientOrders from "./components/ClientOrders";
import ClientChat from "./components/ClientChat";
import ClientProfile from "./components/ClientProfile";
import AdminLogin from "./components/AdminLogin";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./components/AdminDashboard";
import AdminUsers from "./components/AdminUsers";
import AdminOrders from "./components/AdminOrders";
import AdminChefs from "./components/AdminChefs";
import AdminFinance from "./components/AdminFinance";
import AdminSettings from "./components/AdminSettings";
import AdminOrderDetails from "./components/AdminOrderDetails";
import DishPassport from "./components/DishPassport";
import FarmersMarket from "./components/FarmersMarket";
import AICoach from "./components/AICoach";
import AIChefAssistant from "./components/AIChefAssistant";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ToastProvider } from "./contexts/ToastContext";
import { WebSocketProvider } from "./contexts/WebSocketContext";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import ErrorBoundary from "./components/ErrorBoundary";
import NavigationProvider from "./components/NavigationProvider.jsx";
import IconShowcase from "./components/IconShowcase";
import OrderLifecycleTest from "./components/OrderLifecycleTest";
import OrderTestMonitor from "./components/OrderTestMonitor";
import TestShareNutrition from "./components/TestShareNutrition";
import TestSmartTagging from "./components/TestSmartTagging";
import SmartNotifications from "./components/SmartNotifications";
import RealTimeAnalytics from "./components/RealTimeAnalytics";
import { useAuth } from "./contexts/AuthContext";

function ProtectedRoute({ children, requireAdmin = false, allowedRoles = null }) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return null;
  if (!isAuthenticated) {
    if (requireAdmin) {
      return <Navigate to="/admin/login" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  const normalizedRole = (user?.role || "").toString().toUpperCase();
  const rolesToAllow = allowedRoles
    ? allowedRoles.map((r) => r.toString().toUpperCase())
    : null;

  if (requireAdmin && normalizedRole !== "ADMIN") {
    return <Navigate to="/admin/login" replace />;
  }

  if (rolesToAllow && rolesToAllow.length > 0 && !rolesToAllow.includes(normalizedRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  // CRA автоматически выставляет PUBLIC_URL из package.json "homepage"
  const basename = process.env.PUBLIC_URL || "";

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <ToastProvider>
            <AuthProvider>
              <NotificationProvider>
                <WebSocketProvider>
                  <Router basename={basename}>
                    <NavigationProvider>
                      <div className="AppWrapper">
                        {/* Маршрутизация */}
                        <Routes>
                          <Route path="/" element={<Home />} />
                          <Route path="/guest/menu" element={<GuestMenu />} />

                          {/* Поварские маршруты */}
                          <Route path="/register" element={<Register />} />
                          <Route path="/login" element={<Login />} />
                          <Route path="/chef" element={<ChefRedirect />} />
                          <Route
                            path="/chef/:chefId/menu"
                            element={
                              <ProtectedRoute>
                                <ChefMenu />
                              </ProtectedRoute>
                            }
                          />

                          {/* Клиентские маршруты */}
                          <Route
                            path="/client/register"
                            element={<ClientRegister />}
                          />
                          <Route
                            path="/client/login"
                            element={<ClientLogin />}
                          />
                          <Route path="/client" element={<ClientRedirect />} />
                          <Route
                            path="/client/menu"
                            element={
                              <ProtectedRoute>
                                <ClientMenu />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/client/farmers-market"
                            element={
                              <ProtectedRoute>
                                <FarmersMarket />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/client/cart"
                            element={
                              <ProtectedRoute>
                                <Cart />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/client/checkout"
                            element={
                              <ProtectedRoute>
                                <RealCheckout />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/client/order-confirmation"
                            element={
                              <ProtectedRoute>
                                <OrderConfirmation />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/client/orders"
                            element={
                              <ProtectedRoute>
                                <ClientOrders />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/client/chat"
                            element={
                              <ProtectedRoute>
                                <ClientChat />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/client/profile"
                            element={
                              <ProtectedRoute>
                                <ClientProfile />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/dish/:chefId/:dishId/passport"
                            element={<DishPassport />}
                          />
                          <Route
                            path="/client/ai-coach"
                            element={
                              <ProtectedRoute>
                                <AICoach />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/chef/ai-assistant"
                            element={
                              <ProtectedRoute>
                                <AIChefAssistant />
                              </ProtectedRoute>
                            }
                          />

                          {/* Демонстрация иконок */}
                          <Route path="/icons" element={<IconShowcase />} />

                          {/* Админские маршруты */}
                          <Route path="/admin/login" element={<AdminLogin />} />
                          <Route
                            path="/admin"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminDashboard />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/dashboard"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminDashboard />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/users"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminUsers />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/orders"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminOrders />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/chefs"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminChefs />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/orders/:orderId"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminOrderDetails />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/finance"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminFinance />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/settings"
                            element={
                              <ProtectedRoute requireAdmin={true}>
                                <AdminLayout>
                                  <AdminSettings />
                                </AdminLayout>
                              </ProtectedRoute>
                            }
                          />

                          {/* Тест жизненного цикла заказа */}
                          <Route
                            path="/test/order-lifecycle"
                            element={<OrderLifecycleTest />}
                          />
                          <Route
                            path="/test/monitor"
                            element={<OrderTestMonitor />}
                          />
                          <Route
                            path="/test/share-nutrition"
                            element={<TestShareNutrition />}
                          />
                          <Route
                            path="/test/smart-tagging"
                            element={<TestSmartTagging />}
                          />
                        </Routes>
                      </div>

                      {/* Новые компоненты */}
                      <SmartNotifications />
                      <RealTimeAnalytics />
                    </NavigationProvider>
                  </Router>
                </WebSocketProvider>
              </NotificationProvider>
            </AuthProvider>
          </ToastProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

function ChefRedirect() {
  const token = localStorage.getItem("authToken");
  const chefId = localStorage.getItem("chefId");
  const userId = localStorage.getItem("userId");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Если нет chefId, используем userId или создаем временный ID
  const targetChefId = chefId || userId || "temp-chef-id";
  const target = `/chef/${encodeURIComponent(targetChefId)}/menu`;

  return <Navigate to={target} replace />;
}

function ClientRedirect() {
  const token = localStorage.getItem("authToken");
  const role = localStorage.getItem("role");
  if (!token || role !== "client")
    return <Navigate to="/client/login" replace />;
  return <Navigate to="/client/menu" replace />;
}

export default App;
