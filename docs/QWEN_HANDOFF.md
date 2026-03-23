# Qwen Handoff

This document is for the implementation model that will continue the project.

## Mission

Build the narrowest useful version of FlutterCraft:

- a browser-based visual builder
- a constrained Flutter-safe widget tree
- JSON persistence
- Flutter Dart export

Do not widen scope into a full design platform.

## Non-Negotiable Product Rules

1. The internal model must stay Flutter-oriented, not generic-design-oriented.
2. Unsupported design patterns should be blocked, not approximated silently.
3. Export readability matters more than cleverness.
4. The MVP is single-screen first.
5. Deterministic local behavior comes before AI features.

## Recommended Initial Stack

- React
- TypeScript
- Vite
- Zustand
- dnd-kit

## Initial File Scaffold To Create

```text
src/
  app/
    App.tsx
    main.tsx
  components/
    shell/
    palette/
    canvas/
    inspector/
    tree/
  core/
    schema/
    defaults/
    validation/
    render/
  export/
    flutter/
  persistence/
  state/
  styles/
```

## Task Sequence

### Task 1

Bootstrap the web app.

Expected result:

- Vite React TypeScript project
- basic shell layout with left, center, right panels

### Task 2

Implement the domain types.

Expected result:

- widget type definitions
- document schema
- default screen factory

### Task 3

Implement the preview renderer.

Expected result:

- default screen renders inside a phone frame
- selection works

### Task 4

Implement the inspector for a minimal subset.

Start with:

- `Text`
- `Container`
- `Column`
- `Row`

### Task 5

Implement insertion and tree editing.

Prefer a simple add flow first if drag/drop slows progress.

### Task 6

Implement the Flutter exporter.

Start with:

- `Scaffold`
- `Column`
- `Row`
- `Container`
- `Text`
- `ElevatedButton`
- `TextField`

## Suggested Acceptance Checks

- creating a `Text` node changes the canvas
- editing text updates preview
- `Column` children export in order
- invalid parent-child pairs are blocked
- exported code uses stable formatting

## Coding Guidance

- keep modules small and typed
- avoid over-engineering generic schema systems
- explicit widget-specific definitions are preferred for MVP
- avoid premature abstraction for widgets not yet supported

## Scope Traps To Avoid

- freeform vector editing
- Penpot or Figma import
- backend APIs
- AI-driven layout generation in the core MVP
- routing and full app generation

## What Good Looks Like

By the end of the first implementation pass, a user should be able to build a simple login screen
and export a readable Dart file that is faster to refine than starting from scratch.

## Suggested Prompt For Qwen

Use this repo's documentation as the source of truth and implement the MVP in small, working slices.
Start by scaffolding a Vite React TypeScript app and building the three-panel editor shell. Then
implement the typed document model, a default screen document, and a recursive canvas preview.
After that, add selection, a minimal inspector, insertion actions, and a Flutter exporter for the
initial widget subset. Keep the app single-screen, local-first, and deterministic.
