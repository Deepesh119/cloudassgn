import { useRef, useMemo } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useTable } from '../../hooks/useTable'
import TableToolbar from './TableToolbar'
import TableFilters from './TableFilters'
import TableHeader from './TableHeader'
import TableRow from './TableRow'
import Pagination from './Pagination'
import './EditableTable.css'

const ROW_HEIGHT = 44

export default function EditableTable() {
  const { ready, processedRows, viewMode, page, pageSize, columns } = useTable()
  const parentRef = useRef(null)

  const pagedRows = useMemo(() => {
    if (viewMode !== 'pagination') return processedRows
    const start = (page - 1) * pageSize
    return processedRows.slice(start, start + pageSize)
  }, [viewMode, processedRows, page, pageSize])

  const displayRows = viewMode === 'virtual' ? processedRows : pagedRows

  const virtualizer = useVirtualizer({
    count: viewMode === 'virtual' ? displayRows.length : 0,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 12,
  })

  if (!ready) {
    return (
      <div className="table-shell loading-shell">
        <div className="loader" role="status" aria-live="polite">
          <div className="loader-bar" />
          <p>Loading employee records…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="table-shell">
      <TableToolbar />
      <TableFilters />

      <div
        className="table-scroll"
        ref={parentRef}
        role="grid"
        aria-rowcount={displayRows.length}
        aria-colcount={columns.length + 1}
        aria-label="Employee table"
      >
        <div className="table-inner">
          <TableHeader />

          {viewMode === 'virtual' ? (
            <div
              className="virtual-body"
              style={{ height: virtualizer.getTotalSize(), position: 'relative' }}
            >
              {virtualizer.getVirtualItems().map((vItem) => {
                const row = displayRows[vItem.index]
                return (
                  <TableRow
                    key={row.id}
                    row={row}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: `${vItem.size}px`,
                      transform: `translateY(${vItem.start}px)`,
                    }}
                  />
                )
              })}
            </div>
          ) : (
            <div className="paged-body">
              {displayRows.map((row) => (
                <TableRow key={row.id} row={row} style={{ height: ROW_HEIGHT }} />
              ))}
              {displayRows.length === 0 && (
                <div className="empty-state">No rows match the current filters.</div>
              )}
            </div>
          )}

          {viewMode === 'virtual' && displayRows.length === 0 && (
            <div className="empty-state">No rows match the current filters.</div>
          )}
        </div>
      </div>

      {viewMode === 'pagination' && <Pagination />}
    </div>
  )
}
