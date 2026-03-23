import type { ScreenDocument } from "../../core/schema/document-schema";
import { emitNode } from "./emit-node";

export function exportScreen(document: ScreenDocument) {
  const className = document.screen.name || "GeneratedScreen";
  const body = emitNode(document.screen.root, 2);

  return `import 'package:flutter/material.dart';

class ${className} extends StatelessWidget {
  const ${className}({super.key});

  @override
  Widget build(BuildContext context) {
${body}
  }
}
`;
}
