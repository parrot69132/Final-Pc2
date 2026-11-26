import { Navigate, Outlet } from 'react-router-dom'
import { getToken } from '../api'
import Navbar from './Navbar'

export default function ProtectedRoute() {
  if (!getToken()) {
    return <Navigate to="/login" replace />
  }
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-4xl p-6">
        <Outlet />
      </main>
    </div>
  )
}
