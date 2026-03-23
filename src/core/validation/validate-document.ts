import type { ScreenDocument, WidgetNode } from "../schema/document-schema";
import { canHaveMultipleChildren, canHaveSingleChild, isLeafWidget } from "./parent-child-rules";

export interface ValidationIssue {
  nodeId: string;
  message: string;
}

function validateNode(node: WidgetNode, issues: ValidationIssue[]) {
  if (isLeafWidget(node.type) && node.children.length > 0) {
    issues.push({
      nodeId: node.id,
      message: `${node.type} cannot have children.`,
    });
  }

  if (canHaveSingleChild(node.type) && node.children.length > 1) {
    issues.push({
      nodeId: node.id,
      message: `${node.type} supports at most one child in the MVP.`,
    });
  }

  if (!canHaveMultipleChildren(node.type) && !canHaveSingleChild(node.type) && !isLeafWidget(node.type)) {
    return;
  }

  node.children.forEach((child) => {
    if ("slot" in child) {
      validateNode(child.node, issues);
      return;
    }

    validateNode(child, issues);
  });
}

export function validateDocument(document: ScreenDocument) {
  const issues: ValidationIssue[] = [];

  if (document.screen.root.type !== "Scaffold") {
    issues.push({
      nodeId: document.screen.root.id,
      message: "The screen root must be a Scaffold.",
    });
  }

  validateNode(document.screen.root, issues);

  return issues;
}
