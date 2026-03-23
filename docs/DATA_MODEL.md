# Data Model

## Document Model

The core saved artifact is a single-screen JSON document.

The document should be stable, explicit, and versioned.

## Top-Level Shape

```json
{
  "version": 1,
  "screen": {
    "id": "screen_root",
    "name": "LoginScreen",
    "root": {
      "id": "node_scaffold_1",
      "type": "Scaffold",
      "props": {
        "backgroundColor": "#FFFFFF"
      },
      "children": [
        {
          "slot": "body",
          "node": {
            "id": "node_column_1",
            "type": "Column",
            "props": {
              "mainAxisAlignment": "center",
              "crossAxisAlignment": "stretch",
              "padding": 16,
              "gap": 12
            },
            "children": [
              {
                "id": "node_text_1",
                "type": "Text",
                "props": {
                  "text": "Welcome back",
                  "fontSize": 24,
                  "fontWeight": "bold",
                  "textAlign": "center"
                },
                "children": []
              }
            ]
          }
        }
      ]
    }
  }
}
```

## Node Contract

Every node should have:

- `id`
- `type`
- `props`
- `children`

Optional editor metadata can exist separately and should not be mixed into the persisted document.

## Slot Model

Some widgets require named child slots instead of generic children. For the MVP, keep this simple.

Examples:

- `Scaffold` supports `body`
- later versions may support `appBar`, `floatingActionButton`, and `bottomNavigationBar`

Generic layout containers can simply use ordered children.

## Widget Types

Recommended enum values:

- `Scaffold`
- `Container`
- `Column`
- `Row`
- `Stack`
- `ListView`
- `Card`
- `Text`
- `Image`
- `Icon`
- `ElevatedButton`
- `TextField`
- `Spacer`

## Common Props

Some props are common across multiple widgets:

- `width`
- `height`
- `padding`
- `margin`
- `backgroundColor`
- `alignment`

These should still be surfaced through per-widget schemas so the exporter stays explicit.

## Per-Widget Props

### Scaffold

- `backgroundColor`

Slots:

- `body`

### Container

- `width`
- `height`
- `padding`
- `margin`
- `backgroundColor`
- `borderRadius`
- `alignment`

Children:

- zero or one child for MVP

### Column and Row

- `mainAxisAlignment`
- `crossAxisAlignment`
- `padding`
- `gap`

Children:

- ordered child list

### Stack

- `padding`

Children:

- ordered child list

Stack child metadata may later include positioning values. For MVP, defer custom absolute positioning
until the rest of the editor is stable.

### ListView

- `padding`
- `scrollDirection`
- `gap`

Children:

- ordered child list

### Text

- `text`
- `fontSize`
- `fontWeight`
- `color`
- `textAlign`
- `maxLines`

### Image

- `src`
- `width`
- `height`
- `fit`

### Icon

- `icon`
- `size`
- `color`

### ElevatedButton

- `label`
- `backgroundColor`
- `foregroundColor`

### TextField

- `labelText`
- `hintText`
- `obscureText`

### Card

- `padding`
- `margin`
- `elevation`
- `borderRadius`

Children:

- zero or one child for MVP

### Spacer

- `flex`

## Validation Rules

Examples of structural rules:

- root node must be `Scaffold`
- `Text` cannot have children
- `Column` and `Row` may contain only widget nodes, not slot wrappers
- `Scaffold` may have only recognized slots
- `Spacer` is only valid inside flex containers such as `Column` and `Row`

## Versioning

Persist a `version` field from day one.

If the schema changes later:

- old files can be migrated
- exporter behavior can remain stable

## Export Mapping Principle

Each saved node should map predictably to exactly one Dart emitter path.

Avoid ambiguous node types that require complex inference during export.
