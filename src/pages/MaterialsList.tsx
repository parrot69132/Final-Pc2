import { useEffect, useState } from 'react'
import { getMaterials } from '../api'
import MaterialCard from '../components/MaterialCard'
import Pagination from '../components/Pagination'
import type { Material } from '../types'

const PAGE_SIZE = 5

export default function MaterialsList() {
  const [materials, setMaterials] = useState<Material[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getMaterials(page, PAGE_SIZE)
        setMaterials(data.items)
        setTotalPages(data.totalPages)
      } catch {
        setError('No se pudo cargar el listado.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [page])

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-800">Materiales</h1>

      {loading ? (
        <p className="text-slate-600">Cargando...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : materials.length === 0 ? (
        <p className="text-slate-600">No hay materiales para mostrar.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {materials.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} disabled={loading} />
    </section>
  )
}
