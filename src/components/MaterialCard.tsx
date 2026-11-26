import { Link } from 'react-router-dom'
import type { Material } from '../types'

interface MaterialCardProps {
  material: Material
}

export default function MaterialCard({ material }: MaterialCardProps) {
  return (
    <Link
      to={`/materials/${material.id}`}
      className="block rounded-lg border bg-white p-4 shadow-sm hover:border-blue-400"
    >
      <h2 className="text-lg font-semibold text-slate-800">{material.title}</h2>
      <p className="text-sm text-slate-600">Autor: {material.author}</p>
      <p className="text-sm text-slate-600">Categoría: {material.category}</p>
      <p className="text-sm text-slate-600">Ejemplares disponibles: {material.availableCopies}</p>
    </Link>
  )
}
