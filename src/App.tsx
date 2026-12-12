// Step 0: the smallest useful React component.
//
// A component is just a function that returns JSX (HTML-like syntax that
// compiles to plain function calls). React calls this function to find out
// what should be on screen.
function App() {
  const appName = 'Mini Map Editor'

  return (
    <main className="app">
      <h1>{appName}</h1>
      <p>Step 0 is done: React is rendering this text.</p>
      <p>
        Open <code>docs/LEARNING_PLAN.md</code> to see where we go next.
      </p>
    </main>
  )
}

export default App
