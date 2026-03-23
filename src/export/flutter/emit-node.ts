import type { SlotChild, WidgetNode } from "../../core/schema/document-schema";
import { emitProps } from "./emit-props";

function indent(level: number) {
  return "  ".repeat(level);
}

function emitChildren(children: Array<WidgetNode | SlotChild>, level: number) {
  return children
    .map((child) => {
      if ("slot" in child) {
        return emitNode(child.node, level);
      }

      return emitNode(child, level);
    })
    .join(",\n");
}

export function emitNode(node: WidgetNode, level = 0): string {
  const pad = indent(level);
  const props = emitProps(node);

  if (node.type === "Scaffold") {
    const bodyChild = node.children.find((child): child is SlotChild => "slot" in child && child.slot === "body");
    const body = bodyChild ? emitNode(bodyChild.node, level + 2) : `${indent(level + 2)}const SizedBox.shrink()`;

    return `${pad}return Scaffold(
${indent(level + 1)}body:
${body},
${pad});`;
  }

  if (node.type === "Column" || node.type === "Row" || node.type === "ListView" || node.type === "Stack") {
    const children = emitChildren(node.children, level + 2);
    return `${pad}${node.type}(
${props}${props ? "\n" : ""}${indent(level + 1)}children: [
${children}
${indent(level + 1)}],
${pad})`;
  }

  if (node.type === "Text") {
    return `${pad}Text('${String(node.props.text ?? "")}')`;
  }

  if (node.type === "ElevatedButton") {
    return `${pad}ElevatedButton(
${indent(level + 1)}onPressed: () {},
${indent(level + 1)}child: Text('${String(node.props.label ?? "Button")}'),
${pad})`;
  }

  if (node.type === "TextField") {
    return `${pad}const TextField()`;
  }

  return `${pad}${node.type}()`;
}
