import type { ReactNode } from 'react'

// The sidebar doesn't know what goes inside it. It only provides the frame.
// This "composition via children" pattern is how React avoids inheritance.
export function Sidebar({ children }: { children: ReactNode }) {
  return <aside className="sidebar">{children}</aside>
}
