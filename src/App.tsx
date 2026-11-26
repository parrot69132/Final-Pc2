import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import MaterialsList from './pages/MaterialsList'
import MaterialDetail from './pages/MaterialDetail'
import MyLoans from './pages/MyLoans'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/materials" element={<MaterialsList />} />
        <Route path="/materials/:id" element={<MaterialDetail />} />
        <Route path="/loans" element={<MyLoans />} />
      </Route>
      <Route path="*" element={<Navigate to="/materials" replace />} />
    </Routes>
  )
}
