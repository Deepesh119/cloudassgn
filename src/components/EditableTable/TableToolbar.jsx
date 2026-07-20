import { exportToCsv } from '../../utils/tableUtils'
import { useTable } from '../../hooks/useTable'

export default function TableToolbar() {
  const {
    columns,
    processedRows,
    totalCount,
    dirtyCount,
    viewMode,
    setViewMode,
    filters,
    clearFilters,
    ready,
  } = useTable()

  const activeFilterCount = Object.values(filters).filter(
    (f) =>
      f &&
      ((f.text && f.text.trim()) ||
        (f.min !== '' && f.min != null) ||
        (f.max !== '' && f.max != null)),
  ).length

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <div className="stat-pills" role="status" aria-live="polite">
          <span className="stat">
            <strong>{ready ? totalCount.toLocaleString() : '…'}</strong> rows
          </span>
          <span className="stat muted">
            Showing <strong>{processedRows.length.toLocaleString()}</strong>
          </span>
          {dirtyCount > 0 && (
            <span className="stat warn">
              {dirtyCount} unsaved
            </span>
          )}
        </div>
      </div>

      <div className="toolbar-right">
        <div className="segmented" role="group" aria-label="View mode">
          <button
            type="button"
            className={viewMode === 'virtual' ? 'active' : ''}
            onClick={() => setViewMode('virtual')}
            aria-pressed={viewMode === 'virtual'}
          >
            Virtual scroll
          </button>
          <button
            type="button"
            className={viewMode === 'pagination' ? 'active' : ''}
            onClick={() => setViewMode('pagination')}
            aria-pressed={viewMode === 'pagination'}
          >
            Pagination
          </button>
        </div>

        {activeFilterCount > 0 && (
          <button type="button" className="btn ghost" onClick={clearFilters}>
            Clear filters ({activeFilterCount})
          </button>
        )}

        <button
          type="button"
          className="btn primary"
          onClick={() => exportToCsv(processedRows, columns)}
          disabled={!ready || processedRows.length === 0}
        >
          Export CSV
        </button>
      </div>
    </div>
  )
}
