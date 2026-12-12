import { Panel } from './Panel'

export type LayerInfo = {
  id: string
  name: string
  visible: boolean
}

type LayersPanelProps = {
  layers: LayerInfo[]
}

export function LayersPanel({ layers }: LayersPanelProps) {
  return (
    <Panel title="Layers">
      <ul className="layer-list">
        {/* Rendering a list = mapping data to JSX. Each item needs a stable,
            unique `key` so React can tell items apart between renders. */}
        {layers.map((layer) => (
          <li key={layer.id}>
            <label>
              {/* `readOnly` for now: in Step 2 this checkbox becomes interactive. */}
              <input type="checkbox" checked={layer.visible} readOnly />
              {layer.name}
            </label>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
