import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { createLoan, getMaterial } from '../api'
import Button from '../components/Button'
import FormField, { inputClass } from '../components/FormField'
import type { ApiError, Material } from '../types'

export default function MaterialDetail() {
  const { id } = useParams()
  const [material, setMaterial] = useState<Material | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [days, setDays] = useState('')
  const [daysError, setDaysError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [success, setSuccess] = useState('')
  const [sending, setSending] = useState(false)

  const loadMaterial = useCallback(async () => {
    if (!id) return
    try {
      const data = await getMaterial(id)
      setMaterial(data)
      setLoadError('')
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        setLoadError('El material no existe.')
      } else {
        setLoadError('No se pudo cargar el material.')
      }
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    setLoading(true)
    loadMaterial()
  }, [loadMaterial])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitError('')
    setSuccess('')

    const n = Number(days)
    if (days.trim() === '' || !Number.isInteger(n) || n < 1 || n > 7) {
      setDaysError('Ingresa un número entero entre 1 y 7.')
      return
    }
    setDaysError('')
    if (!id) return

    setSending(true)
    try {
      await createLoan(id, n)
      setSuccess('Préstamo registrado correctamente.')
      setDays('')
      await loadMaterial()
    } catch (err) {
      if (axios.isAxiosError<ApiError>(err) && err.response?.status === 409 && err.response.data?.code === 'NO_COPIES') {
        setSubmitError('El material ya no tiene ejemplares disponibles.')
        await loadMaterial()
      } else if (axios.isAxiosError(err) && err.response?.status === 400) {
        setSubmitError('Revisa los días de préstamo.')
      } else {
        setSubmitError('No se pudo registrar el préstamo.')
      }
    } finally {
      setSending(false)
    }
  }

  if (loading) return <p className="text-slate-600">Cargando...</p>
  if (loadError || !material)
    return (
      <div>
        <p className="text-red-600">{loadError}</p>
        <Link to="/materials" className="text-blue-600 hover:underline">
          ← Volver al listado
        </Link>
      </div>
    )

  return (
    <section>
      <Link to="/materials" className="text-sm text-blue-600 hover:underline">
        ← Volver al listado
      </Link>

      <div className="mt-4 rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800">{material.title}</h1>
        <p className="text-slate-600">Autor: {material.author}</p>
        <p className="text-slate-600">Categoría: {material.category}</p>
        <p className="text-slate-600">Ejemplares disponibles: {material.availableCopies}</p>
        <p className="mt-3 text-slate-700">{material.description}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 rounded-lg border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-800">Solicitar préstamo</h2>

        <FormField id="days" label="Días de préstamo (1 a 7)" error={daysError}>
          <input
            id="days"
            type="number"
            min={1}
            max={7}
            step={1}
            className={inputClass}
            value={days}
            onChange={(e) => setDays(e.target.value)}
          />
        </FormField>

        {submitError && <p className="mb-4 text-sm text-red-600">{submitError}</p>}
        {success && <p className="mb-4 text-sm text-green-600">{success}</p>}

        <Button type="submit" disabled={sending}>
          {sending ? 'Enviando...' : 'Solicitar préstamo'}
        </Button>
      </form>
    </section>
  )
}
