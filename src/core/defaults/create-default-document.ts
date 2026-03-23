import type { ScreenDocument, WidgetNode } from "../schema/document-schema";

function createTextNode(): WidgetNode {
  return {
    id: "node_text_welcome",
    type: "Text",
    props: {
      text: "Welcome back",
      fontSize: 24,
      fontWeight: "bold",
      textAlign: "center",
    },
    children: [],
  };
}

function createButtonNode(): WidgetNode {
  return {
    id: "node_button_continue",
    type: "ElevatedButton",
    props: {
      label: "Continue",
      backgroundColor: "#111827",
      foregroundColor: "#FFFFFF",
    },
    children: [],
  };
}

function createColumnNode(): WidgetNode {
  return {
    id: "node_column_body",
    type: "Column",
    props: {
      padding: 16,
      gap: 12,
      mainAxisAlignment: "center",
      crossAxisAlignment: "stretch",
    },
    children: [createTextNode(), createButtonNode()],
  };
}

export function createDefaultDocument(): ScreenDocument {
  return {
    version: 1,
    screen: {
      id: "screen_root",
      name: "LoginScreen",
      root: {
        id: "node_scaffold_root",
        type: "Scaffold",
        props: {
          backgroundColor: "#F8FAFC",
        },
        children: [
          {
            slot: "body",
            node: createColumnNode(),
          },
        ],
      },
    },
  };
}
