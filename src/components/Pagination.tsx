import Button from './Button'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (newPage: number) => void
  disabled?: boolean
}

export default function Pagination({ page, totalPages, onPageChange, disabled = false }: PaginationProps) {
  const isEmpty = totalPages === 0
  const canGoBack = !isEmpty && page > 1
  const canGoNext = !isEmpty && page < totalPages

  return (
    <nav aria-label="Paginación" className="mt-6 flex items-center justify-center gap-4">
      <Button variant="secondary" disabled={!canGoBack || disabled} onClick={() => onPageChange(page - 1)}>
        Anterior
      </Button>
      <span className="text-sm text-slate-700">
        Página {isEmpty ? 0 : page} de {totalPages}
      </span>
      <Button variant="secondary" disabled={!canGoNext || disabled} onClick={() => onPageChange(page + 1)}>
        Siguiente
      </Button>
    </nav>
  )
}
