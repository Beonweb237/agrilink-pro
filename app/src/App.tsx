import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import DistributorDashboard from './pages/DistributorDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Messages from './pages/Messages'
import Orders from './pages/Orders'
import Wallet from './pages/Wallet'

function Placeholder({ title }: { title: string }) {
  return (
    <div className="min-h-[100dvh] pt-[72px] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-display font-bold text-forest mb-4">{title}</h1>
        <p className="text-gray-500">Cette page sera bientôt disponible.</p>
      </div>
    </div>
  )
}

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex">
      <div className="hidden lg:block w-1/2 relative">
        <img
          src="/auth-farm.jpg"
          alt="Cameroon farmland"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest/80 to-leaf/60" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white max-w-md">
            <h2 className="font-display font-bold text-4xl mb-4">AgriLink Pro</h2>
            <p className="text-lg text-white/80">
              La plateforme B2B agricole qui connecte les producteurs camerounais aux distributeurs de confiance.
            </p>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8 bg-cream">
        {children}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/login" element={<AuthLayout><Placeholder title="Login Page" /></AuthLayout>} />
      <Route path="/register" element={<AuthLayout><Placeholder title="Register Page" /></AuthLayout>} />
      <Route path="/marketplace" element={<Layout><Placeholder title="Marketplace" /></Layout>} />
      <Route path="/marketplace/:id" element={<Layout><Placeholder title="Product Detail" /></Layout>} />
      <Route path="/dashboard/producer" element={<Layout><Placeholder title="Producer Dashboard" /></Layout>} />
      <Route path="/dashboard/distributor" element={<Layout><DistributorDashboard /></Layout>} />
      <Route path="/dashboard/admin" element={<Layout><AdminDashboard /></Layout>} />
      <Route path="/messages" element={<Layout><Messages /></Layout>} />
      <Route path="/orders" element={<Layout><Orders /></Layout>} />
      <Route path="/wallet" element={<Layout><Wallet /></Layout>} />
    </Routes>
  )
}
