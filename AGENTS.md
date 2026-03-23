# Agent Notes

This repository is for FlutterCraft, a constrained visual builder that exports Flutter screen code.

## Project Intent

Build a narrow screen builder, not a full design platform.

The editor should only support structures that can be exported to readable Flutter code with high
confidence.

## Source Of Truth

Read these documents before implementing:

1. `README.md`
2. `docs/MVP.md`
3. `docs/ARCHITECTURE.md`
4. `docs/DATA_MODEL.md`
5. `docs/IMPLEMENTATION_PLAN.md`
6. `docs/QWEN_HANDOFF.md`

If implementation and docs diverge, either:

- update the docs to reflect a clearly better decision, or
- align implementation back to the docs

Do not silently drift.

## Rules

1. Prefer explicit widget-specific code over premature generic abstractions.
2. Keep the product single-screen first.
3. Keep persistence local-first.
4. Block unsupported parent-child structures in the editor.
5. Keep exported Dart readable and deterministic.
6. Do not widen scope into Figma or Penpot import during the MVP.
7. Avoid backend work unless absolutely required.

## Preferred Stack

- React
- TypeScript
- Vite
- Zustand
- dnd-kit

## MVP Priority Order

1. app shell
2. document schema
3. preview renderer
4. selection
5. inspector
6. insertion and reorder
7. save/load
8. Flutter exporter

## Design Principle

If the editor can create invalid or ambiguous structures, the exporter will become unreliable.

Guard the model early.
