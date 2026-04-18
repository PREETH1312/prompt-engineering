import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import DashboardHome from './pages/DashboardHome'
import Customers from './pages/Customers'
import Accessories from './pages/Accessories'
import Mobiles from './pages/Mobiles'
import Repairs from './pages/Repairs'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="customers" element={<Customers />} />
          <Route path="accessories" element={<Accessories />} />
          <Route path="mobiles" element={<Mobiles />} />
          <Route path="repairs" element={<Repairs />} />
          <Route path="analytics" element={<DashboardHome />} />
          <Route path="settings" element={<div className="p-6">Settings coming soon...</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
