import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { getMyLoans, returnLoan } from '../api'
import Button from '../components/Button'
import type { ApiError, Loan } from '../types'

export default function MyLoans() {
  const [loans, setLoans] = useState<Loan[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [returningId, setReturningId] = useState<number | null>(null)

  const loadLoans = useCallback(async () => {
    try {
      const data = await getMyLoans()
      setLoans(data)
      setError('')
    } catch {
      setError('No se pudieron cargar tus préstamos.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    setLoading(true)
    loadLoans()
  }, [loadLoans])

  async function handleReturn(loanId: number) {
    setActionError('')
    setReturningId(loanId)
    try {
      await returnLoan(loanId)
      await loadLoans()
    } catch (err) {
      if (axios.isAxiosError<ApiError>(err) && err.response?.status === 409 && err.response.data?.code === 'INVALID_STATE') {
        setActionError('El préstamo ya no está activo.')
        await loadLoans()
      } else {
        setActionError('No se pudo devolver el préstamo.')
      }
    } finally {
      setReturningId(null)
    }
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-800">Mis préstamos</h1>

      {actionError && <p className="mb-4 text-sm text-red-600">{actionError}</p>}

      {loading ? (
        <p className="text-slate-600">Cargando...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : loans.length === 0 ? (
        <p className="text-slate-600">No tienes préstamos.</p>
      ) : (
        <ul className="divide-y rounded-lg border bg-white shadow-sm">
          {loans.map((loan) => (
            <li key={loan.id} className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium text-slate-800">{loan.resourceName}</p>
                <p className="text-sm text-slate-600">{loan.days} días</p>
              </div>
              <div className="flex items-center gap-4">
                <span className={loan.status === 'ACTIVE' ? 'text-sm text-green-600' : 'text-sm text-slate-500'}>
                  {loan.status === 'ACTIVE' ? 'Activo' : 'Devuelto'}
                </span>
                {loan.status === 'ACTIVE' && (
                  <Button variant="secondary" disabled={returningId === loan.id} onClick={() => handleReturn(loan.id)}>
                    {returningId === loan.id ? 'Devolviendo...' : 'Devolver'}
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
