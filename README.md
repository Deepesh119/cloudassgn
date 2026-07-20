# Editable Data Table

Simple React table assignment with edit, sort, filter, pagination and csv export.

## How to run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## What it does

- edit text and number cells
- save / cancel / undo for each row
- virtual scroll and pagination
- multi column sorting
- filters + clear filters
- export csv
- warns if you leave with unsaved changes
- uses context for state

## Notes

I used Context + useReducer for the table state.
Draft edits are kept separate until save.
Virtual list is from @tanstack/react-virtual.
Sample data has 20 rows right now (change ROW_COUNT if needed).

## Folder

```
src/
  components/EditableTable/
  context/
  data/
  hooks/
  utils/
  App.jsx
```

## Limits

- undo only goes one step back
- no column resize
- refresh clears edits
