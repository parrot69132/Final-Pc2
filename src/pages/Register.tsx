import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { register } from '../api'
import AuthLayout from '../components/AuthLayout'
import Button from '../components/Button'
import FormField, { inputClass } from '../components/FormField'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setServerError('')

    setLoading(true)
    try {
      await register(name.trim(), email.trim(), password)
      navigate('/login')
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        setServerError('El correo ya está registrado.')
      } else if (axios.isAxiosError(err) && err.response?.status === 400) {
        setServerError('Revisa los datos ingresados.')
      } else {
        setServerError('No se pudo completar el registro.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Crear cuenta">
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="name" label="Nombre">
          <input id="name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>

        <FormField id="email" label="Correo">
          <input id="email" type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>

        <FormField id="password" label="Contraseña">
          <input
            id="password"
            type="password"
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FormField>

        {serverError && <p className="mb-4 text-sm text-red-600">{serverError}</p>}

        <Button type="submit" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrarme'}
        </Button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="text-blue-600 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </AuthLayout>
  )
}
