import { useTable } from '../../hooks/useTable'

export default function TableFilters() {
  const { columns, filters, setFilter } = useTable()

  return (
    <div className="filters" role="search" aria-label="Column filters">
      {columns.map((col) => {
        const f = filters[col.key] || { text: '', min: '', max: '' }

        if (col.type === 'number') {
          return (
            <div key={col.key} className="filter-field" style={{ flexGrow: col.width }}>
              <label className="sr-only" htmlFor={`min-${col.key}`}>
                Min {col.label}
              </label>
              <input
                id={`min-${col.key}`}
                type="number"
                placeholder="Min"
                value={f.min ?? ''}
                onChange={(e) =>
                  setFilter(col.key, { ...f, min: e.target.value === '' ? '' : e.target.value })
                }
              />
              <label className="sr-only" htmlFor={`max-${col.key}`}>
                Max {col.label}
              </label>
              <input
                id={`max-${col.key}`}
                type="number"
                placeholder="Max"
                value={f.max ?? ''}
                onChange={(e) =>
                  setFilter(col.key, { ...f, max: e.target.value === '' ? '' : e.target.value })
                }
              />
            </div>
          )
        }

        return (
          <div key={col.key} className="filter-field" style={{ flexGrow: col.width }}>
            <label className="sr-only" htmlFor={`filter-${col.key}`}>
              Filter {col.label}
            </label>
            <input
              id={`filter-${col.key}`}
              type="search"
              placeholder={`Filter ${col.label.toLowerCase()}…`}
              value={f.text ?? ''}
              onChange={(e) => setFilter(col.key, { ...f, text: e.target.value })}
            />
          </div>
        )
      })}
      <div className="filter-field actions-spacer" aria-hidden="true" />
    </div>
  )
}
