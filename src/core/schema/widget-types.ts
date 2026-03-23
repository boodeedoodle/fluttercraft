export const WIDGET_TYPES = [
  "Scaffold",
  "Container",
  "Column",
  "Row",
  "Stack",
  "ListView",
  "Card",
  "Text",
  "Image",
  "Icon",
  "ElevatedButton",
  "TextField",
  "Spacer",
] as const;

export type WidgetType = (typeof WIDGET_TYPES)[number];
