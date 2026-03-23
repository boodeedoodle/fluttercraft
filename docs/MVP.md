# MVP

## Product Statement

FlutterCraft is a constrained visual editor that helps users build Flutter screen layouts and
export starter Dart code.

The project is successful if it can generate usable Flutter screen code for common mobile UI
patterns faster than hand-writing everything from scratch.

## Core User Story

As a Flutter developer, I want to drag together a basic mobile screen and export readable Dart
code so I can start building quickly.

## Primary Use Cases

- create a login screen
- create a profile screen
- create a settings screen
- create a simple dashboard screen
- create a list-detail style content screen

## Supported Widget Set

Containers and layout:

- `Scaffold`
- `Container`
- `Column`
- `Row`
- `Stack`
- `ListView`
- `Card`
- `Spacer`

Content and controls:

- `Text`
- `Image`
- `Icon`
- `ElevatedButton`
- `TextField`

## Editor Features In Scope

- palette of supported widgets
- phone-sized canvas
- widget tree panel
- selection state
- inspector panel for editing props
- drag/drop add from palette
- drag/drop reorder in valid parent containers
- save screen JSON
- load screen JSON
- export Dart code

## Editor Features Out Of Scope

- responsive breakpoints
- animations
- custom painting
- gestures beyond simple button callbacks placeholders
- app routing
- state management generation
- backend integration
- plugin system
- AI-assisted generation

## UX Constraints

- the canvas should preview the layout, not simulate the full Flutter runtime
- the editor should refuse invalid parent-child combinations
- inspector controls should expose only the props supported by the exporter
- all styling should map cleanly to Flutter properties

## MVP Deliverables

1. local web app running in browser
2. JSON document format for a single screen
3. visual editor for supported widget subset
4. deterministic Flutter exporter
5. two or three starter templates

## Acceptance Criteria

- user can insert a `Column` into a `Scaffold` body
- user can insert children inside `Column`, `Row`, `Stack`, and `ListView`
- user can edit text content, padding, spacing, colors, alignment, and sizing where supported
- user can save a screen to JSON and reload it without loss
- exporter produces a valid Dart widget tree for supported nodes
- exported code is formatted consistently and uses stable property ordering
