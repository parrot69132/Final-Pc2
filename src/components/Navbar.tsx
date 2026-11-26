import { Link, useNavigate } from 'react-router-dom'
import { clearToken } from '../api'
import Button from './Button'

export default function Navbar() {
  const navigate = useNavigate()

  function handleLogout() {
    clearToken()
    navigate('/login')
  }

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between p-4">
        <div className="flex items-center gap-6">
          <Link to="/materials" className="text-lg font-bold text-slate-800">
            BibliotecaActiva
          </Link>
          <Link to="/materials" className="text-sm text-slate-600 hover:text-slate-900">
            Materiales
          </Link>
          <Link to="/loans" className="text-sm text-slate-600 hover:text-slate-900">
            Mis préstamos
          </Link>
        </div>
        <Button variant="secondary" onClick={handleLogout}>
          Cerrar sesión
        </Button>
      </div>
    </header>
  )
}
