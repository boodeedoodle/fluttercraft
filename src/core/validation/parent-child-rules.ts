import type { WidgetType } from "../schema/widget-types";

const FLEX_PARENTS: WidgetType[] = ["Column", "Row"];
const MULTI_CHILD_LAYOUTS: WidgetType[] = ["Column", "Row", "Stack", "ListView"];
const SINGLE_CHILD_LAYOUTS: WidgetType[] = ["Container", "Card"];
const LEAF_WIDGETS: WidgetType[] = ["Text", "Image", "Icon", "ElevatedButton", "TextField", "Spacer"];

export function isFlexParent(type: WidgetType) {
  return FLEX_PARENTS.includes(type);
}

export function canHaveMultipleChildren(type: WidgetType) {
  return MULTI_CHILD_LAYOUTS.includes(type);
}

export function canHaveSingleChild(type: WidgetType) {
  return SINGLE_CHILD_LAYOUTS.includes(type);
}

export function isLeafWidget(type: WidgetType) {
  return LEAF_WIDGETS.includes(type);
}
