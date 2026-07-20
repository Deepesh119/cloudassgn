import { useTable } from '../../hooks/useTable'

export default function TableHeader() {
  const { columns, sorts, toggleSort } = useTable()

  return (
    <div className="table-header" role="row">
      {columns.map((col) => {
        const sort = sorts.find((s) => s.key === col.key)
        const sortIndex = sorts.findIndex((s) => s.key === col.key)
        const ariaSort = !sort
          ? 'none'
          : sort.direction === 'asc'
            ? 'ascending'
            : 'descending'

        return (
          <button
            key={col.key}
            type="button"
            className={`th${col.key === 'id' ? ' id-col' : ''}${sort ? ' sorted' : ''}`}
            style={{ flexGrow: col.width }}
            onClick={() => toggleSort(col.key)}
            role="columnheader"
            aria-sort={ariaSort}
            title="Sort"
          >
            <span>{col.label}</span>
            <span className="sort-indicator" aria-hidden="true">
              {sort ? (sort.direction === 'asc' ? '↑' : '↓') : '↕'}
              {sortIndex >= 0 && sorts.length > 1 && (
                <sup className="sort-order">{sortIndex + 1}</sup>
              )}
            </span>
          </button>
        )
      })}
      <div className="th actions-col" role="columnheader">
        Actions
      </div>
    </div>
  )
}
