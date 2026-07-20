import { TableProvider } from './context/TableContext'
import { useTable } from './hooks/useTable'
import { useUnsavedPrompt } from './hooks/useUnsavedPrompt'
import EditableTable from './components/EditableTable/EditableTable'
import './App.css'

function AppShell() {
  const { hasUnsaved, dirtyCount } = useTable()
  useUnsavedPrompt(hasUnsaved)

  return (
    <div className="app">
      {hasUnsaved && (
        <div className="unsaved-banner" role="status">
          Unsaved changes ({dirtyCount}). Leave page carefully.
        </div>
      )}
      <main className="app-main">
        <EditableTable />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <TableProvider>
      <AppShell />
    </TableProvider>
  )
}
