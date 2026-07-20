import { memo, useCallback } from 'react'
import { useTable } from '../../hooks/useTable'

function formatCell(value, type) {
  if (type === 'number' && typeof value === 'number') {
    return value.toLocaleString()
  }
  return value ?? ''
}

function TableRow({ row, style }) {
  const {
    columns,
    drafts,
    history,
    dirtyIds,
    startEdit,
    updateDraft,
    saveRow,
    cancelRow,
    undoRow,
  } = useTable()

  const draft = drafts[row.id]
  const isEditing = Boolean(draft)
  const isDirty = Boolean(dirtyIds[row.id])
  const canUndo = Boolean(history[row.id])
  const data = draft || row

  const onChange = useCallback(
    (key, type, raw) => {
      let value = raw
      if (type === 'number') {
        value = raw === '' ? '' : Number(raw)
      }
      updateDraft(row.id, key, value)
    },
    [row.id, updateDraft],
  )

  return (
    <div
      className={`table-row${row.id % 2 === 0 ? ' alt' : ''}${isEditing ? ' editing' : ''}${isDirty ? ' dirty' : ''}`}
      style={style}
      role="row"
      data-row-id={row.id}
    >
      {columns.map((col) => {
        const value = data[col.key]

        if (isEditing && col.editable) {
          return (
            <div
              key={col.key}
              className="td"
              style={{ flexGrow: col.width }}
              role="gridcell"
            >
              <input
                className="cell-input"
                type={col.type === 'number' ? 'number' : 'text'}
                value={value ?? ''}
                onChange={(e) => onChange(col.key, col.type, e.target.value)}
                aria-label={`Edit ${col.label}`}
              />
            </div>
          )
        }

        return (
          <div
            key={col.key}
            className={`td${col.key === 'id' ? ' id-col' : ''}${col.type === 'number' && col.key !== 'id' ? ' num' : ''}`}
            style={{ flexGrow: col.width }}
            role="gridcell"
            title={String(value ?? '')}
          >
            {formatCell(value, col.type)}
          </div>
        )
      })}

      <div className="td actions" role="gridcell">
        {!isEditing ? (
          <>
            <button
              type="button"
              className="btn sm"
              onClick={() => startEdit(row.id)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => undoRow(row.id)}
              disabled={!canUndo}
            >
              Undo
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn sm primary"
              onClick={() => saveRow(row.id)}
            >
              Save
            </button>
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => cancelRow(row.id)}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default memo(TableRow)
