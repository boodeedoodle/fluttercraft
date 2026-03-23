import type { SlotChild, WidgetNode } from "../../core/schema/document-schema";
import { emitProps } from "./emit-props";

function indent(level: number) {
  return "  ".repeat(level);
}

function emitChildren(children: Array<WidgetNode | SlotChild>, level: number) {
  if (children.length === 0) {
    return "";
  }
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

  if (node.type === "Container" || node.type === "Card") {
    const child = node.children.length > 0 && !('slot' in node.children[0])
      ? emitNode(node.children[0], level + 1)
      : `${indent(level + 1)}const SizedBox.shrink()`;
    
    let extraProps = "";
    if (node.type === "Container") {
      if (node.props.padding) {
        extraProps += `${indent(level + 1)}padding: const EdgeInsets.all(${node.props.padding}),\n`;
      }
      if (node.props.backgroundColor) {
        extraProps += `${indent(level + 1)}color: Color(0xFF${String(node.props.backgroundColor).replace('#', '')}),\n`;
      }
    } else if (node.type === "Card") {
      if (node.props.elevation) {
        extraProps += `${indent(level + 1)}elevation: ${node.props.elevation},\n`;
      }
      if (node.props.borderRadius) {
        extraProps += `${indent(level + 1)}shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(${node.props.borderRadius})),\n`;
      }
    }
    
    return `${pad}${node.type}(
${extraProps}${indent(level + 1)}child:
${child},
${pad})`;
  }

  if (node.type === "Text") {
    const styleProps: string[] = [];
    if (node.props.fontSize) {
      styleProps.push(`fontSize: ${node.props.fontSize}`);
    }
    if (node.props.fontWeight && node.props.fontWeight !== 'normal') {
      const fw = String(node.props.fontWeight).startsWith('w') 
        ? `FontWeight.${node.props.fontWeight}`
        : `FontWeight.${node.props.fontWeight}`;
      styleProps.push(`fontWeight: ${fw}`);
    }
    if (node.props.textAlign) {
      styleProps.push(`textAlign: TextAlign.${node.props.textAlign}`);
    }
    
    if (styleProps.length > 0) {
      return `${pad}Text(
${indent(level + 1)}'${String(node.props.text ?? "")}',
${indent(level + 1)}style: const TextStyle(${styleProps.join(", ")}),
${pad})`;
    }
    return `${pad}Text('${String(node.props.text ?? "")}')`;
  }

  if (node.type === "ElevatedButton") {
    return `${pad}ElevatedButton(
${indent(level + 1)}onPressed: () {},
${indent(level + 1)}child: Text('${String(node.props.label ?? "Button")}'),
${pad})`;
  }

  if (node.type === "TextField") {
    const parts: string[] = [];
    if (node.props.hintText) {
      parts.push(`${indent(level + 1)}hintText: '${node.props.hintText}'`);
    }
    if (node.props.labelText) {
      parts.push(`${indent(level + 1)}labelText: '${node.props.labelText}'`);
    }
    if (node.props.obscureText) {
      parts.push(`${indent(level + 1)}obscureText: true`);
    }
    if (parts.length > 0) {
      return `${pad}const TextField(
${parts.join(",\n")},
${pad})`;
    }
    return `${pad}const TextField()`;
  }

  if (node.type === "Image") {
    const src = String(node.props.src ?? "");
    const width = node.props.width ? `, width: ${node.props.width}` : "";
    const height = node.props.height ? `, height: ${node.props.height}` : "";
    return `${pad}Image.network('${src}'${width}${height})`;
  }

  if (node.type === "Icon") {
    const size = node.props.size ? `, size: ${node.props.size}` : "";
    return `${pad}Icon(Icons.${node.props.icon ?? "star"}${size})`;
  }

  if (node.type === "Spacer") {
    const flex = node.props.flex ? `, flex: ${node.props.flex}` : "";
    return `${pad}Spacer(${flex ? flex.substring(2) : ""})`;
  }

  return `${pad}${node.type}()`;
}
