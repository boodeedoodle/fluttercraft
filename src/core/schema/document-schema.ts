import type { WidgetType } from "./widget-types";

export type ScaffoldSlot = "body";

export interface SlotChild {
  slot: ScaffoldSlot;
  node: WidgetNode;
}

export interface WidgetNode {
  id: string;
  type: WidgetType;
  props: Record<string, unknown>;
  children: Array<WidgetNode | SlotChild>;
}

export interface ScreenDefinition {
  id: string;
  name: string;
  root: WidgetNode;
}

export interface ScreenDocument {
  version: number;
  screen: ScreenDefinition;
}
