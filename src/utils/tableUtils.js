export function applySorts(rows, sorts) {
  if (!sorts.length) return rows

  return [...rows].sort((a, b) => {
    for (const { key, direction } of sorts) {
      const av = a[key]
      const bv = b[key]

      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av ?? '').localeCompare(String(bv ?? ''), undefined, {
              numeric: true,
              sensitivity: 'base',
            })

      if (cmp !== 0) return direction === 'asc' ? cmp : -cmp
    }
    return 0
  })
}

export function applyFilters(rows, filters) {
  const active = Object.entries(filters).filter(([, f]) => {
    if (!f) return false
    return (
      (f.text && f.text.trim()) ||
      (f.min !== '' && f.min != null) ||
      (f.max !== '' && f.max != null)
    )
  })

  if (!active.length) return rows

  return rows.filter((row) =>
    active.every(([key, f]) => {
      const value = row[key]

      if (f.text && f.text.trim()) {
        if (!String(value ?? '').toLowerCase().includes(f.text.trim().toLowerCase())) {
          return false
        }
      }

      if (typeof value === 'number') {
        if (f.min !== '' && f.min != null && value < Number(f.min)) return false
        if (f.max !== '' && f.max != null && value > Number(f.max)) return false
      }

      return true
    }),
  )
}

export function exportToCsv(rows, columns, filename = 'employees.csv') {
  const headers = columns.map((c) => c.label)
  const keys = columns.map((c) => c.key)

  const escape = (val) => {
    const s = String(val ?? '')
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`
    return s
  }

  const lines = [
    headers.map(escape).join(','),
    ...rows.map((row) => keys.map((k) => escape(row[k])).join(',')),
  ]

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
