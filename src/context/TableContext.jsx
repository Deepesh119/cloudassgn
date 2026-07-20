import {
  useCallback,
  useMemo,
  useReducer,
} from 'react'
import { generateEmployees, COLUMNS } from '../data/generateData'
import { applyFilters, applySorts } from '../utils/tableUtils'
import { TableContext } from './tableContextInstance'

const ROW_COUNT = 20

const initialState = {
  rows: [],
  drafts: {},
  history: {},
  dirtyIds: {},
  sorts: [],
  filters: {},
  viewMode: 'virtual',
  page: 1,
  pageSize: 10,
  ready: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, rows: action.payload, ready: true }

    case 'START_EDIT': {
      const { id } = action
      if (state.drafts[id]) return state
      const row = state.rows.find((r) => r.id === id)
      if (!row) return state
      return {
        ...state,
        drafts: { ...state.drafts, [id]: { ...row } },
      }
    }

    case 'UPDATE_DRAFT': {
      const { id, key, value } = action
      const draft = state.drafts[id]
      if (!draft) return state
      return {
        ...state,
        drafts: { ...state.drafts, [id]: { ...draft, [key]: value } },
        dirtyIds: { ...state.dirtyIds, [id]: true },
      }
    }

    case 'SAVE_ROW': {
      const { id } = action
      const draft = state.drafts[id]
      if (!draft) return state

      const prev = state.rows.find((r) => r.id === id)
      const rows = state.rows.map((r) => (r.id === id ? { ...draft } : r))
      const drafts = { ...state.drafts }
      delete drafts[id]
      const dirtyIds = { ...state.dirtyIds }
      delete dirtyIds[id]

      return {
        ...state,
        rows,
        drafts,
        dirtyIds,
        history: { ...state.history, [id]: { ...prev } },
      }
    }

    case 'CANCEL_ROW': {
      const { id } = action
      const drafts = { ...state.drafts }
      delete drafts[id]
      const dirtyIds = { ...state.dirtyIds }
      delete dirtyIds[id]
      return { ...state, drafts, dirtyIds }
    }

    case 'UNDO_ROW': {
      const { id } = action
      const prev = state.history[id]
      if (!prev) return state

      const rows = state.rows.map((r) => (r.id === id ? { ...prev } : r))
      const history = { ...state.history }
      delete history[id]
      const drafts = { ...state.drafts }
      delete drafts[id]
      const dirtyIds = { ...state.dirtyIds }
      delete dirtyIds[id]

      return { ...state, rows, history, drafts, dirtyIds }
    }

    case 'TOGGLE_SORT': {
      const { key } = action
      const existing = state.sorts.find((s) => s.key === key)
      let sorts

      if (!existing) {
        sorts = [...state.sorts, { key, direction: 'asc' }]
      } else if (existing.direction === 'asc') {
        sorts = state.sorts.map((s) =>
          s.key === key ? { ...s, direction: 'desc' } : s,
        )
      } else {
        sorts = state.sorts.filter((s) => s.key !== key)
      }

      return { ...state, sorts, page: 1 }
    }

    case 'SET_FILTER': {
      const { key, filter } = action
      return {
        ...state,
        filters: { ...state.filters, [key]: filter },
        page: 1,
      }
    }

    case 'CLEAR_FILTERS':
      return { ...state, filters: {}, page: 1 }

    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload, page: 1 }

    case 'SET_PAGE':
      return { ...state, page: action.payload }

    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.payload, page: 1 }

    default:
      return state
  }
}

export function TableProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    ...initialState,
    rows: generateEmployees(ROW_COUNT),
    ready: true,
  }))

  const processedRows = useMemo(() => {
    const filtered = applyFilters(state.rows, state.filters)
    return applySorts(filtered, state.sorts)
  }, [state.rows, state.filters, state.sorts])

  const dirtyCount = useMemo(
    () => Object.keys(state.dirtyIds).length,
    [state.dirtyIds],
  )

  const hasUnsaved = dirtyCount > 0

  const startEdit = useCallback((id) => dispatch({ type: 'START_EDIT', id }), [])
  const updateDraft = useCallback(
    (id, key, value) => dispatch({ type: 'UPDATE_DRAFT', id, key, value }),
    [],
  )
  const saveRow = useCallback((id) => dispatch({ type: 'SAVE_ROW', id }), [])
  const cancelRow = useCallback((id) => dispatch({ type: 'CANCEL_ROW', id }), [])
  const undoRow = useCallback((id) => dispatch({ type: 'UNDO_ROW', id }), [])
  const toggleSort = useCallback((key) => dispatch({ type: 'TOGGLE_SORT', key }), [])
  const setFilter = useCallback(
    (key, filter) => dispatch({ type: 'SET_FILTER', key, filter }),
    [],
  )
  const clearFilters = useCallback(() => dispatch({ type: 'CLEAR_FILTERS' }), [])
  const setViewMode = useCallback(
    (mode) => dispatch({ type: 'SET_VIEW_MODE', payload: mode }),
    [],
  )
  const setPage = useCallback((page) => dispatch({ type: 'SET_PAGE', payload: page }), [])
  const setPageSize = useCallback(
    (size) => dispatch({ type: 'SET_PAGE_SIZE', payload: size }),
    [],
  )

  const value = useMemo(
    () => ({
      ...state,
      columns: COLUMNS,
      processedRows,
      dirtyCount,
      hasUnsaved,
      totalCount: state.rows.length,
      startEdit,
      updateDraft,
      saveRow,
      cancelRow,
      undoRow,
      toggleSort,
      setFilter,
      clearFilters,
      setViewMode,
      setPage,
      setPageSize,
    }),
    [
      state,
      processedRows,
      dirtyCount,
      hasUnsaved,
      startEdit,
      updateDraft,
      saveRow,
      cancelRow,
      undoRow,
      toggleSort,
      setFilter,
      clearFilters,
      setViewMode,
      setPage,
      setPageSize,
    ],
  )

  return <TableContext.Provider value={value}>{children}</TableContext.Provider>
}
