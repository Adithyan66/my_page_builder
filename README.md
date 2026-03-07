## My Page Builder

**My Page Builder** is a small block-based landing page editor built with **React**, **TypeScript**, and **Vite**.  
Users can add text, image, and button blocks from a sidebar, drag to reorder them on the canvas, and edit content inline, with the layout persisted automatically to `localStorage`.

LIVE Link :- https://my-page-builder-fwf6.vercel.app/

### Tech stack

- **Framework**: React 19 + TypeScript
- **Bundler/dev server**: Vite
- **Linting**: ESLint + TypeScript ESLint
- **State management**: React context + reducer
- **Persistence**: `localStorage` (via a small helper in `src/hooks/useLocalStorage.ts`)

### Features

- **Add blocks from a sidebar**: Use the sidebar to insert new text, image, and button blocks into the page.
- **Drag-and-drop reordering**: Reorder blocks on the canvas with smooth drag-and-drop interactions.
- **Inline editing**: Update block content directly in place (text content, image URL/alt text, button label/color).
- **Persistent layout**: The block list is automatically synced to `localStorage` using `VITE_STORAGE_KEY`, so refreshing the page keeps your layout.
- **Type-safe data model**: Blocks are strongly typed via `Block`/`BlockType` and managed through a centralized context/reducer.

### Architecture

- **Blocks state layer**
  - `BlocksProvider` (`src/context/BlocksProvider.tsx`) holds the canonical list of blocks in a reducer and exposes actions (`addBlock`, `updateBlock`, `deleteBlock`, `moveBlock`, `saveNow`).
  - `BlocksContext`/`useBlocks` provide a simple hook-based API for components to interact with the page model.
- **Drag and drop**
  - Uses **`@dnd-kit/core`**, **`@dnd-kit/sortable`**, and **`@dnd-kit/utilities`** for keyboard- and pointer-friendly drag-and-drop.
  - `Canvas` (`src/components/canvas/Canvas.tsx`) wires `DndContext` + `SortableContext` to the blocks list and calls `moveBlock` when the user reorders items.
  - `BlockWrapper` (`src/components/block/BlockWrapper.tsx`) uses `useSortable` to make each block draggable and applies transform styles.
- **UI composition**
  - `Sidebar` (`src/components/sidebar/Sidebar.tsx`) lets the user add new blocks via `useBlocks`.
  - `Canvas` renders the ordered list of `BlockWrapper` components and displays an empty-state hint when there are no blocks.
  - `BlockFactory` renders the correct visual/editor component for each block type.
- **Persistence**
  - A small helper in `src/hooks/useLocalStorage.ts` reads/writes JSON to `localStorage`.
  - When the app loads, `BlocksProvider` initializes from `localStorage` (or from `initialBlocks` in `src/app/initialState.ts` if nothing is stored yet).

### Getting started

#### Prerequisites

- **Node.js**: v18 or newer
- **npm**: v9+ (or use `pnpm`/`yarn` and adapt commands)

#### Install dependencies

```bash
npm install
```

#### Run the dev server

```bash
npm run dev
```

Vite will print a local URL (by default something like `http://localhost:5173`) where you can open the app.

#### Build for production

```bash
npm run build
```

The compiled assets will be output to the `dist` folder.

#### Preview the production build

```bash
npm run preview
```

#### Lint the code

```bash
npm run lint
```

### Environment variables

Blocks are stored in `localStorage` under a configurable key:

- **`VITE_STORAGE_KEY`**: Name of the `localStorage` key used to persist blocks.

Create a `.env` file in the project root and set a key, for example:

```bash
VITE_STORAGE_KEY=my-page-builder-blocks
```

### Project structure

- **`src/main.tsx`**: Bootstraps React and renders `App`.
- **`src/App.tsx`**: Wraps the application in `BlocksProvider` and lays out the sidebar + canvas UI.
- **`src/app/initialState.ts`**: Exposes `initialBlocks`, the starting list of blocks.
- **`src/context/BlocksProvider.tsx`**: Contains the reducer, actions, and persistence logic for managing blocks.
- **`src/context/BlocksContext.ts`**: Defines the React context and context value type.
- **`src/types/blocks.ts`**: Type definitions for all supported block types.
- **`src/utils/id.ts`**: Helper for generating stable block IDs.
- **`src/utils/dnd.ts`**: Utility for reordering items in a list.
- **`src/hooks/useLocalStorage.ts`**: Helpers for reading/writing JSON data to `localStorage`.

### Screenshots

<!-- Add your screenshots to a `screenshots` folder in the project root (for example `screenshots/landing-empty.png`), then reference them here: -->

<!-- ![Empty canvas state](./screenshots/landing-empty.png) -->
![Page with multiple blocks](./screenshots/landing-with-blocks.png)

### Extending the builder

- **Add a new block type**: Update `BlockType` and `Block` in `src/types/blocks.ts`, adjust `createDefaultBlock` in `src/context/BlocksProvider.tsx`, and extend any UI components that render/edit blocks.
- **Change persistence behaviour**: Modify `writeJsonToLocalStorage` and `readJsonFromLocalStorage` in `src/hooks/useLocalStorage.ts` or replace them with your own storage implementation.
- **Build a visual editor**: Create components that consume `BlocksContext` to render blocks, provide drag-and-drop, and expose controls for editing their data.
