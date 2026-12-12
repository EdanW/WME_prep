# Learning plan: a Mini Map Editor in React + OpenLayers

This repo is a learning project. We build a small, simplified clone of the
*ideas* behind the Waze Map Editor (WME), one step at a time. Each step adds a
few React or OpenLayers concepts, and we stop after each one so you can read the
code, run it, and ask questions before moving on.

## What WME is (and why the mock looks the way it does)

WME is the browser app that volunteer editors use to change the Waze map. From
the public docs and the WME JavaScript SDK, the main ideas are:

| WME concept | What it means | Where we learn it |
| --- | --- | --- |
| **Segments** | Road pieces (a line geometry) with attributes: road type, street name, direction, speed limit, lock rank | Steps 5, 8 |
| **Nodes / junctions** | Points where segments meet; turns are defined between segments at a node | Steps 5, 11 |
| **Venues (places)** | Points or areas such as gas stations and parking lots | Step 5 |
| **Layers** | Toggleable map layers (roads, places, satellite imagery, map comments...) | Steps 2, 6 |
| **Selection** | Click a feature on the map, the sidebar shows its editable properties | Step 7 |
| **Edit actions + undo/redo** | Every change is an action that can be undone before saving | Steps 9, 10 |
| **Save** | Pending edits are sent to the server in one batch, and can fail | Step 12 |
| **Data loaded by viewport** | Only the visible area's data is fetched as you pan/zoom | Step 12 |
| **Editor rank / locks** | A segment locked at rank 3 can only be edited by rank 3+ editors | Step 13 |

About the real stack: public sources describe WME as built on OpenLayers (an
older 2.x version historically) with a newer UI layer on top, and Waze now
publishes a TypeScript SDK (`wme-sdk`) with modules like `DataModel.Segments`,
`DataModel.Nodes`, `DataModel.Venues`, `Editing`, `Map` and an event bus. We
don't know the team's exact internal stack, so this course uses **modern
OpenLayers (v10) + React 19 + TypeScript**. The concepts carry over: how React
and an imperative map library share a page, who owns the data, how selection
and editing flow through state. Ask the team on day one which OpenLayers
version and state library they use, and we can adjust later steps.

## The mock app

**Mini Map Editor**: a map of a small area with fake roads, junctions and places.
You can toggle layers, select a road, edit its name and type in a sidebar, draw
a new road, undo/redo, and "save" to a fake server.

Layout (we build it up gradually):

```
+-----------------------------------------------------------+
| Toolbar: [Undo] [Redo] [Draw road]        [Save (3)]       |
+------------------------------------------+----------------+
|                                          | Sidebar        |
|            OpenLayers map                |  - Layers      |
|                                          |  - Selected    |
|                                          |    feature     |
+------------------------------------------+----------------+
| Status bar: zoom 15 | 34.78, 32.08                         |
+-----------------------------------------------------------+
```

## The steps

Each step has its own lesson file in `docs/lessons/`, written when we get there,
and lands as its own pull request so the diff *is* the lesson.

### Part 1: React on its own (no map yet)

**Step 0: Project setup** *(done in this PR)*
- Concepts: Vite dev server, how `index.html` → `main.tsx` → `App.tsx` fit
  together, what JSX compiles to, `StrictMode`.
- You build: nothing yet. Run it, read the files, change the text.

**Step 1: Components and props**
- Concepts: splitting UI into components, props as function parameters,
  typing props with TypeScript, `children`, rendering lists with `key`.
- You build: the static app shell (Toolbar, Sidebar, MapArea placeholder,
  StatusBar) with hardcoded data.
- Why: WME's UI is a set of panels around a map. This is the skeleton.

**Step 2: State and events**
- Concepts: `useState`, event handlers, re-rendering, "lifting state up" to a
  common parent, controlled checkboxes.
- You build: a working Layers panel where checkboxes toggle layers on/off (just
  state for now, nothing on a map yet).
- Why: the mental model "UI = f(state)" is the single most important React idea.

### Part 2: Bringing in OpenLayers

**Step 3: Mounting a map: `useRef` and `useEffect`**
- Concepts: React renders a `<div>`, OpenLayers draws into it. `useRef` to
  reach the DOM node and to hold the `Map` object; `useEffect` with an empty
  dependency array to create it once; cleanup (`map.setTarget(undefined)`); why
  StrictMode runs effects twice in dev and why that is a feature.
- OpenLayers: `Map`, `View`, `TileLayer` + `OSM` source, projections
  (EPSG:3857 vs lon/lat, `fromLonLat`).
- You build: a real OSM map in the MapArea.

**Step 4: Map events into React state**
- Concepts: subscribing to OpenLayers events in an effect and unsubscribing in
  cleanup, avoiding stale closures, sharing the map instance with React
  Context, writing a custom hook (`useMap()`).
- OpenLayers: `moveend`, `pointermove`, `view.getZoom()`.
- You build: the status bar shows live zoom and cursor coordinates.

**Step 5: The data model and vector layers**
- Concepts: TypeScript domain types (`Segment`, `Node`, `Venue`), mock data,
  "who owns the data": React state as the source of truth, OpenLayers features
  as a *view* of it.
- OpenLayers: `VectorLayer`, `VectorSource`, `Feature`, `LineString`, `Point`,
  `Style` functions (color/width by road type).
- You build: fake roads, junctions and places drawn on the map.

**Step 6: Layers wired to the map**
- Concepts: effects with dependencies (`useEffect(..., [visible])`), syncing
  React state *into* an imperative library.
- OpenLayers: `layer.setVisible()`, z-index, a satellite-like tile layer.
- You build: the Step 2 Layers panel now really shows and hides map layers.

### Part 3: Editing

**Step 7: Selection**
- Concepts: one piece of state (`selectedId`) driving two places at once (map
  highlight + sidebar), derived data instead of duplicated state.
- OpenLayers: `map.forEachFeatureAtPixel` or the `Select` interaction,
  highlight styles.
- You build: click a road → it highlights → sidebar shows its properties.

**Step 8: Forms and immutable updates**
- Concepts: controlled inputs, `<select>`, immutable updates
  (`{...segment, name}`), why mutating state breaks React.
- You build: edit a road's name, type, speed limit; the map restyles live.

**Step 9: `useReducer` and edit actions**
- Concepts: moving logic out of components into a pure reducer, typed
  action unions (`{ type: 'UPDATE_SEGMENT', ... }`), Context + reducer as a
  small store. Short comparison with Redux/Zustand.
- You build: all edits go through actions, like WME's action model.

**Step 10: Undo / redo**
- Concepts: keeping history in state (past / present / future), keyboard
  shortcuts with a `keydown` listener in an effect, disabling buttons from
  derived state.
- You build: Ctrl+Z / Ctrl+Y and toolbar buttons that undo any edit.

**Step 11: Geometry editing**
- Concepts: letting OpenLayers own a short-lived interaction, then committing
  the result back into React state as an action (so undo still works).
- OpenLayers: `Draw`, `Modify`, `Snap` interactions, `modifyend`/`drawend`.
- You build: draw a new road that snaps to junctions; drag road vertices.

### Part 4: Real-app concerns

**Step 12: Async data: loading by viewport and saving**
- Concepts: async work in effects, loading/error states, race conditions
  (ignore stale responses with an abort flag / `AbortController`), dirty
  tracking.
- You build: a fake server (`setTimeout` + random failures) that returns only
  features in the current extent on `moveend`, and a Save button with a
  pending-edits counter.

**Step 13: Permissions and locks**
- Concepts: derived/computed state, conditional rendering, disabling controls.
- You build: a "current user rank" switch; locked roads show a lock icon and
  can't be edited by lower ranks.

**Step 14: Performance and testing**
- Concepts: when React re-renders, `memo`, `useMemo`, `useCallback`, React
  DevTools Profiler; testing components with Vitest + React Testing Library;
  testing the reducer as plain functions.
- You build: tests for the reducer and the sidebar, and fix one deliberate
  re-render problem.

## How we work

1. I open a PR for one step, with a lesson file explaining every new concept.
2. You read the diff and the lesson, run it, poke at it, and ask questions.
3. Optional: small "try it yourself" exercises at the end of each lesson.
4. When you say go, we merge and start the next step.
