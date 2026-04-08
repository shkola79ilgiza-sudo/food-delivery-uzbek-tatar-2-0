import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { CheckoutPage } from './pages/CheckoutPage'
import { DashboardPage } from './pages/DashboardPage'
import { HolidaysPage } from './pages/HolidaysPage'
import { MenuPage } from './pages/MenuPage'
import { OrdersPage } from './pages/OrdersPage'
import { PaymentSuccessPage } from './pages/PaymentSuccessPage'
import { TrackOrderPage } from './pages/TrackOrderPage'
import { ChefDashboardPage } from './pages/chef/ChefDashboardPage'
import { ChefMenuPage } from './pages/chef/ChefMenuPage'
import { ChefOrdersPage } from './pages/chef/ChefOrdersPage'
import { ChefPurchasesPage } from './pages/chef/ChefPurchasesPage'
import { rehydrateCartFromStorage } from './store/useCartStore'

export default function App() {
  useEffect(() => {
    const syncCart = () => rehydrateCartFromStorage()
    window.addEventListener('fdos-storage', syncCart)
    window.addEventListener('storage', syncCart)
    return () => {
      window.removeEventListener('fdos-storage', syncCart)
      window.removeEventListener('storage', syncCart)
    }
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<MenuPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="payment-success" element={<PaymentSuccessPage />} />
          <Route path="track/:orderId" element={<TrackOrderPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="holidays" element={<HolidaysPage />} />
          <Route path="chef/menu" element={<ChefMenuPage />} />
          <Route path="chef/orders" element={<ChefOrdersPage />} />
          <Route path="chef/dashboard" element={<ChefDashboardPage />} />
          <Route path="chef/purchases" element={<ChefPurchasesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
