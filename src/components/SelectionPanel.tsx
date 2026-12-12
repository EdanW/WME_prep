import { Panel } from './Panel'

type SelectionPanelProps = {
  // `?` makes the prop optional: its type is `string | undefined`.
  selectedName?: string
}

export function SelectionPanel({ selectedName }: SelectionPanelProps) {
  return (
    <Panel title="Selection">
      {/* Conditional rendering is a plain JS expression: here a ternary. */}
      {selectedName ? (
        <p>
          Selected: <strong>{selectedName}</strong>
        </p>
      ) : (
        <p className="muted">Click a road on the map to select it.</p>
      )}
    </Panel>
  )
}
