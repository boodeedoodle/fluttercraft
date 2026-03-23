import type { WidgetNode } from "../../core/schema/document-schema";

export function emitProps(node: WidgetNode) {
  const lines: string[] = [];

  if (node.type === "Column" || node.type === "Row") {
    if (node.props.mainAxisAlignment) {
      lines.push(`      mainAxisAlignment: MainAxisAlignment.${String(node.props.mainAxisAlignment)},`);
    }

    if (node.props.crossAxisAlignment) {
      lines.push(`      crossAxisAlignment: CrossAxisAlignment.${String(node.props.crossAxisAlignment)},`);
    }
  }

  return lines.join("\n");
}
