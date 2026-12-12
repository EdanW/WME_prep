import type { ReactNode } from 'react'

// Props are just the function's parameters, collected in one object.
// We describe their shape with a TypeScript type.
type PanelProps = {
  title: string
  // `children` is whatever you put between <Panel> and </Panel>.
  // ReactNode = anything React can render: JSX, strings, numbers, null, arrays.
  children: ReactNode
}

// Destructuring the props object right in the parameter list is the usual style.
export function Panel({ title, children }: PanelProps) {
  return (
    <section className="panel">
      <h2 className="panel-title">{title}</h2>
      {children}
    </section>
  )
}
