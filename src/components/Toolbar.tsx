// A component with no props. It always renders the same thing.
// In later steps these buttons will get onClick handlers and disabled states.
export function Toolbar() {
  return (
    <header className="toolbar">
      <button type="button">Undo</button>
      <button type="button">Redo</button>
      <button type="button">Draw road</button>
      <span className="toolbar-spacer" />
      <button type="button">Save</button>
    </header>
  )
}
