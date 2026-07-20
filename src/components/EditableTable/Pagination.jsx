import { useTable } from '../../hooks/useTable'

export default function Pagination() {
  const { page, pageSize, setPage, setPageSize, processedRows } = useTable()
  const totalPages = Math.max(1, Math.ceil(processedRows.length / pageSize))
  const safePage = Math.min(page, totalPages)

  return (
    <div className="pagination" role="navigation" aria-label="Pagination">
      <label className="page-size">
        Rows per page
        <select
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
          aria-label="Rows per page"
        >
          {[10, 25, 50, 100].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <div className="page-controls">
        <button
          type="button"
          className="btn sm"
          disabled={safePage <= 1}
          onClick={() => setPage(1)}
          aria-label="First page"
        >
          «
        </button>
        <button
          type="button"
          className="btn sm"
          disabled={safePage <= 1}
          onClick={() => setPage(safePage - 1)}
          aria-label="Previous page"
        >
          ‹
        </button>
        <span className="page-info">
          Page <strong>{safePage}</strong> of <strong>{totalPages.toLocaleString()}</strong>
        </span>
        <button
          type="button"
          className="btn sm"
          disabled={safePage >= totalPages}
          onClick={() => setPage(safePage + 1)}
          aria-label="Next page"
        >
          ›
        </button>
        <button
          type="button"
          className="btn sm"
          disabled={safePage >= totalPages}
          onClick={() => setPage(totalPages)}
          aria-label="Last page"
        >
          »
        </button>
      </div>
    </div>
  )
}
