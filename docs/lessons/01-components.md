# Step 1: Components and props

Goal: build the static shell of the editor out of small components, and pass
data into them with props. Nothing is interactive yet; that's Step 2.

```
+-----------------------------------------------+
| <Toolbar />                                   |
+-------------------------------+---------------+
|                               | <Sidebar>     |
|  <MapArea />                  |  <LayersPanel>|
|                               |  <Selection.. |
+-------------------------------+---------------+
| <StatusBar />                                 |
+-----------------------------------------------+
```

## Files in this step

```
src/
  App.tsx                  composes everything, owns the (hardcoded) data
  components/
    Toolbar.tsx            no props
    Panel.tsx              title + children (a reusable frame)
    LayersPanel.tsx        list rendering with key
    SelectionPanel.tsx     optional prop + conditional rendering
    Sidebar.tsx            children only
    MapArea.tsx            placeholder for the map
    StatusBar.tsx          number + tuple props
```

## 1. Props are function parameters

You already know this pattern from TypeScript: a function that takes an object.

```tsx
type StatusBarProps = {
  zoom: number
  center: [number, number]
}

export function StatusBar({ zoom, center }: StatusBarProps) { ... }
```

And using it looks like HTML attributes:

```tsx
<StatusBar zoom={15} center={[34.7818, 32.0853]} />
```

which compiles to roughly `jsx(StatusBar, { zoom: 15, center: [...] })`. React
calls `StatusBar` with that object. Strings can be written as `title="Layers"`;
anything else goes in `{ }`.

TypeScript checks every prop at the call site. Try removing `zoom={15}` in
`App.tsx`: the build fails with "Property 'zoom' is missing".

**Props are read-only.** A component never changes its own props. If something
needs to change over time, it is *state* (Step 2).

## 2. `children`: composition instead of inheritance

```tsx
<Panel title="Layers">
  <ul>...</ul>
</Panel>
```

Whatever is between the tags arrives as the `children` prop. `Panel` and
`Sidebar` don't know what they contain; they only draw the frame. This is how
React builds reusable layout pieces. There's no class hierarchy: you nest
components instead.

The type for "anything renderable" is `ReactNode`.

## 3. Rendering lists with `key`

```tsx
{layers.map((layer) => (
  <li key={layer.id}>...</li>
))}
```

There's no special loop syntax. You map an array of data to an array of JSX.

`key` tells React which item is which between renders. When a list changes
(an item is inserted, removed, reordered), React matches old and new items by
key and only updates what changed. Rules:

- Use a stable, unique id from your data (`layer.id`, later `segment.id`).
- Don't use the array index if the list can reorder or have items removed:
  React would attach state to the wrong item.
- Remove the `key` and look at the browser console: React warns you.

This will matter a lot when we render hundreds of road segments.

## 4. Conditional rendering

JSX is just expressions, so you use normal JS:

```tsx
{selectedName ? <p>Selected: {selectedName}</p> : <p>Nothing selected</p>}
{isDirty && <span>Unsaved changes</span>}   // render-or-nothing
```

`null`, `undefined` and `false` render nothing. (Watch out: `0` *does* render,
so `{count && ...}` prints `0` when count is 0. Use `{count > 0 && ...}`.)

## 5. Where does data live?

Right now `LAYERS` is a constant in `App.tsx` and flows **down** through props:
`App` → `LayersPanel` → each `<li>`. Data in React flows one way, parent to child.
In Step 2 we'll ask: when the user clicks a checkbox *inside* `LayersPanel`, how
does `App` find out? That's where state and callbacks come in.

## 6. Small things you'll notice

- One component per file, named exports (`export function Toolbar`). Both
  are conventions, not rules.
- `import { type LayerInfo }`: `verbatimModuleSyntax` in `tsconfig.app.json`
  requires marking type-only imports, so they are erased at build time.
- `readOnly` on the checkboxes: a checkbox with `checked` but no `onChange` is
  "controlled but frozen", and React warns unless you say so. Step 2 fixes this
  properly.
- Styling is plain CSS in `index.css` using a CSS grid. Teams often use CSS
  modules or a component library instead; plain CSS keeps the focus on React.

## Try it yourself

1. Add a fourth layer, "Map comments", to `LAYERS`. Notice that you changed
   data, not UI code.
2. Pass `selectedName={undefined}` (or remove the prop) and check that the
   empty-state text appears.
3. Make a `PlacesPanel` component that uses `<Panel title="Places">` and lists
   three hardcoded places (`{ id, name, category }`) as `<li>` items.
4. Give `Toolbar` a `pendingEdits: number` prop and show it on the Save button,
   e.g. `Save (3)`. Hide the number when it's 0.

Next, **Step 2: State and events**, makes the layer checkboxes actually work.
