import type { WidgetType } from "./widget-types";

export interface WidgetDefinition {
  type: WidgetType;
  label: string;
  category: "layout" | "content" | "input";
}

export const WIDGET_DEFINITIONS: WidgetDefinition[] = [
  { type: "Scaffold", label: "Scaffold", category: "layout" },
  { type: "Container", label: "Container", category: "layout" },
  { type: "Column", label: "Column", category: "layout" },
  { type: "Row", label: "Row", category: "layout" },
  { type: "Stack", label: "Stack", category: "layout" },
  { type: "ListView", label: "ListView", category: "layout" },
  { type: "Card", label: "Card", category: "layout" },
  { type: "Text", label: "Text", category: "content" },
  { type: "Image", label: "Image", category: "content" },
  { type: "Icon", label: "Icon", category: "content" },
  { type: "ElevatedButton", label: "Button", category: "input" },
  { type: "TextField", label: "Text Field", category: "input" },
  { type: "Spacer", label: "Spacer", category: "layout" },
];
