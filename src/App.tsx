import { LayersPanel, type LayerInfo } from './components/LayersPanel'
import { MapArea } from './components/MapArea'
import { SelectionPanel } from './components/SelectionPanel'
import { Sidebar } from './components/Sidebar'
import { StatusBar } from './components/StatusBar'
import { Toolbar } from './components/Toolbar'

// Hardcoded data for now. In Step 2 it moves into React state.
const LAYERS: LayerInfo[] = [
  { id: 'roads', name: 'Roads', visible: true },
  { id: 'places', name: 'Places', visible: true },
  { id: 'satellite', name: 'Satellite imagery', visible: false },
]

// App composes the shell out of smaller components and passes data down as props.
// Data flows one way: parent -> child.
function App() {
  return (
    <div className="app-shell">
      <Toolbar />
      <MapArea />
      <Sidebar>
        <LayersPanel layers={LAYERS} />
        <SelectionPanel selectedName="Herzl St" />
      </Sidebar>
      <StatusBar zoom={15} center={[34.7818, 32.0853]} />
    </div>
  )
}

export default App
