# Architecture

## High-Level Design

FlutterCraft should be a client-side web app with a small, explicit domain model.

There are four major layers:

1. editor UI
2. application state
3. domain model and validation
4. exporter

The same document tree drives both the canvas preview and the Flutter code export.

## Core Principle

The internal data model should look more like Flutter widget composition than like a general
design tool scene graph.

That means:

- tree-shaped structure first
- constrained layout rules
- explicit widget types
- explicit prop schemas
- deterministic export

## Runtime Model

### 1. Palette

Provides insertable widget blueprints with default props.

Responsibilities:

- list supported widget types
- create default node payloads
- annotate allowed parent types

### 2. Document Tree

Represents the screen as nested widget nodes.

Responsibilities:

- keep stable node ids
- store type, props, style, and children
- preserve order

### 3. Selection Layer

Tracks:

- selected node id
- hover target
- drag target
- insert position

### 4. Inspector

Edits node props through typed field definitions.

Responsibilities:

- show only controls relevant to the selected widget type
- normalize values
- prevent invalid combinations

### 5. Canvas Renderer

Renders an editor preview from the document tree.

Responsibilities:

- present a phone frame
- render a simplified widget preview
- show selection outlines
- show drop targets

### 6. Validation Layer

Runs structural checks before rendering and export.

Responsibilities:

- parent-child compatibility
- required props
- prop value normalization
- exportability checks

### 7. Exporter

Converts the document tree into Flutter Dart source.

Responsibilities:

- map node types to Flutter widgets
- emit stable formatting
- omit unsupported or empty props where appropriate
- keep code readable

## Recommended Frontend Stack

- React for UI
- TypeScript for schema safety
- Zustand for editor state
- dnd-kit for drag/drop interactions
- a lightweight custom preview renderer

This is preferable to a canvas-engine-first approach because the UI is mostly structured layout,
not vector drawing.

## Suggested Directory Layout

```text
src/
  app/
    App.tsx
    routes.tsx
  components/
    palette/
    canvas/
    inspector/
    tree/
    shell/
  core/
    schema/
      widget-types.ts
      widget-definitions.ts
      document-schema.ts
    defaults/
      create-default-node.ts
    validation/
      parent-child-rules.ts
      validate-document.ts
    render/
      preview-renderer.tsx
  export/
    flutter/
      export-screen.ts
      emit-node.ts
      emit-props.ts
      templates/
  persistence/
    local-storage.ts
    serialize.ts
  state/
    editor-store.ts
    selectors.ts
    actions.ts
  utils/
    ids.ts
    colors.ts
    spacing.ts
```

## State Shape

Top-level editor state should roughly include:

- `document`
- `selectedNodeId`
- `hoverNodeId`
- `dragState`
- `history`
- `ui`

The document itself should be serializable without editor-only state.

## Preview Strategy

Do not try to run real Flutter in the browser.

Instead:

- create React preview components that visually approximate supported Flutter widgets
- keep preview behavior simple and deterministic
- make export correctness more important than perfect visual parity

This keeps the MVP fast and maintainable.

## Export Strategy

The exporter should be pure and deterministic.

Inputs:

- one screen document

Outputs:

- a Dart screen file as string

Suggested output shape:

- imports
- stateless widget wrapper
- `build()` method
- nested widget tree

Example output target:

```dart
class LoginScreen extends StatelessWidget {
  const LoginScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            const Text('Welcome'),
            const SizedBox(height: 12),
            TextField(),
            const SizedBox(height: 12),
            ElevatedButton(
              onPressed: () {},
              child: const Text('Continue'),
            ),
          ],
        ),
      ),
    );
  }
}
```

## Constraints That Matter

- `Scaffold` is the root screen widget
- `Scaffold.body` accepts exactly one child
- `Text`, `Image`, `Icon`, `TextField`, and `ElevatedButton` are leaf nodes
- `Column`, `Row`, `Stack`, and `ListView` can contain children
- unsupported nesting should be blocked in the editor

## Technical Non-Goals

- backend server for MVP
- multiplayer collaboration
- plugin architecture
- design file importers
- cloud persistence
