# Implementation Plan

## Goal

Ship a usable MVP quickly by building the minimum vertical slice:

- create one screen visually
- edit it
- save it
- export Flutter code

## Phase 1: Project Bootstrap

Deliverables:

- Vite React TypeScript app
- ESLint and Prettier
- basic app shell
- placeholder left panel, center canvas, right inspector

Exit criteria:

- app runs locally
- three-panel layout is in place

## Phase 2: Domain Model

Deliverables:

- widget type enum
- document schema types
- default-node factory
- parent-child rule definitions

Exit criteria:

- app can create an in-memory default screen document
- state is typed and serializable

## Phase 3: Canvas Preview

Deliverables:

- simple phone frame UI
- recursive preview renderer
- node selection on click
- visible selection outline

Exit criteria:

- default screen renders on canvas
- clicking a widget updates selected node state

## Phase 4: Palette and Insertions

Deliverables:

- palette of widget types
- insert node into selected valid container
- drag/drop from palette to canvas or tree

Exit criteria:

- user can add `Text`, `Button`, and layout containers
- invalid drops are blocked

## Phase 5: Inspector

Deliverables:

- per-widget prop forms
- update node props in state
- validation and normalization

Exit criteria:

- user can edit visible text and layout values
- canvas updates immediately

## Phase 6: Tree Panel

Deliverables:

- hierarchical node tree
- selection sync with canvas
- reorder within valid containers

Exit criteria:

- tree reflects actual document structure
- reorder updates both tree and canvas

## Phase 7: Persistence

Deliverables:

- save to localStorage
- export and import JSON manually

Exit criteria:

- screen survives refresh
- user can copy and reload JSON

## Phase 8: Flutter Exporter

Deliverables:

- node emitters by widget type
- screen wrapper template
- stable formatting
- export panel or download action

Exit criteria:

- exported code compiles after minor manual project placement
- generated tree matches the editor structure

## Phase 9: Templates and Polish

Deliverables:

- starter screens
- better empty states
- cleaner inspector UX

Exit criteria:

- user can start from a template
- app feels coherent enough for external testing

## Suggested First Week Task Order

1. bootstrap app shell
2. define types and default screen
3. render preview
4. add selection
5. add inspector editing for `Text` and `Container`
6. add insert actions
7. build exporter
8. expand widget coverage

## Risks

### Risk: Drag/drop complexity grows too early

Mitigation:

- support click-to-insert before full drag/drop
- keep the first valid insertion flow simple

### Risk: Canvas diverges from exporter

Mitigation:

- keep preview components thin
- rely on the same typed prop model for both

### Risk: Unsupported layouts frustrate users

Mitigation:

- communicate the supported subset clearly
- block invalid structures visibly

### Risk: Exported Dart becomes unreadable

Mitigation:

- keep emitter functions small and type-specific
- normalize prop ordering
- prefer readable code over aggressive shorthand

## Definition Of Done For MVP

- one-screen visual builder works
- supported widgets render in preview
- save/load works
- export works
- docs remain consistent with implementation
