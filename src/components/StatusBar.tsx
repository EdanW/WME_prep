type StatusBarProps = {
  zoom: number
  center: [number, number] // a tuple: [longitude, latitude]
}

export function StatusBar({ zoom, center }: StatusBarProps) {
  const [lon, lat] = center
  return (
    <footer className="status-bar">
      zoom {zoom} | {lon.toFixed(4)}, {lat.toFixed(4)}
    </footer>
  )
}
