# Step 0: Project setup

Goal: understand every file in this repo before we write any real code.

## Run it

```bash
npm install
npm run dev      # starts Vite, open the URL it prints (usually http://localhost:5173)
```

Edit the text in `src/App.tsx` and save. The browser updates instantly without a
reload. That is Vite's *hot module replacement* (HMR).

Other scripts in `package.json`:

- `npm run build` type-checks with `tsc -b`, then bundles into `dist/`.
- `npm run lint` runs oxlint (a fast ESLint-compatible linter), including the
  "rules of hooks" check, which will matter a lot from Step 2 on.

## How the page boots

```
index.html            <div id="root"></div> + <script src="/src/main.tsx">
   └─ src/main.tsx    createRoot(rootDiv).render(<App />)
        └─ src/App.tsx   function App() { return <main>...</main> }
```

1. **`index.html`** is the real entry point. Vite serves it and transforms the
   `<script type="module">` it points to. There is one empty `<div id="root">`;
   React will own everything inside it.
2. **`src/main.tsx`** creates a React *root* attached to that div and renders
   the `<App />` component into it. This runs once.
3. **`src/App.tsx`** is our first component.

## What is a component?

A function that returns JSX. That's all.

```tsx
function App() {
  const appName = 'Mini Map Editor'
  return <h1>{appName}</h1>
}
```

JSX is not HTML. The compiler turns it into function calls, roughly:

```ts
jsx('h1', { children: appName })
```

These calls produce plain objects describing the UI (the "virtual DOM"). React
compares them with what it produced last time and updates only the real DOM
nodes that changed. You never touch the DOM directly in React code... except
when an outside library like OpenLayers needs a DOM node, which is exactly what
Step 3 is about.

A few JSX rules you'll see right away:

- `{ ... }` embeds any TypeScript *expression* (not statements).
- `className` instead of `class`, because `class` is a JS keyword.
- A component returns one root element (wrap siblings in `<>...</>` if needed).
- Component names start with a capital letter: `<App />` is a component,
  `<main>` is an HTML tag.

## `StrictMode`

`main.tsx` wraps the app in `<StrictMode>`. In development only, it renders
components twice and runs effects twice (mount → unmount → mount) to surface
bugs such as forgotten cleanup. It does nothing in production builds. It will
bite us (on purpose) in Step 3, when we create the OpenLayers map inside an
effect.

## The other files

| File | Purpose |
| --- | --- |
| `package.json` | Dependencies and scripts. `react` + `react-dom` are the runtime; the rest are dev tools. |
| `vite.config.ts` | Vite config. `@vitejs/plugin-react` adds JSX transform + fast refresh. |
| `tsconfig.json` | Points to two configs: `tsconfig.app.json` (browser code in `src/`) and `tsconfig.node.json` (`vite.config.ts`, which runs in Node). |
| `tsconfig.app.json` | `"jsx": "react-jsx"` lets TS understand JSX; `noEmit` because Vite does the compiling and `tsc` only type-checks. |
| `.oxlintrc.json` | Lint rules. |
| `src/index.css` | Global styles, imported from `main.tsx`. Vite lets you `import` CSS files. |

## Try it yourself

1. Add a second `<p>` that shows today's date using `new Date().toLocaleDateString()`.
2. Make a second component `function Greeting() { ... }` in `App.tsx` and use it
   inside `App` as `<Greeting />`.
3. Break it on purpose: put `class=` instead of `className=` and see what
   TypeScript and the browser console say.

When you're comfortable with this, tell me and we'll start **Step 1: Components
and props**.
