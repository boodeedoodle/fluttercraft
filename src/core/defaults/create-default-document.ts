import type { ScreenDocument, WidgetNode } from '../schema/document-schema';
import type { WidgetType } from '../schema/widget-types';

let nodeIdCounter = 0;

function generateNodeId(type: WidgetType): string {
  nodeIdCounter++;
  return `node_${type.toLowerCase()}_${nodeIdCounter}`;
}

export function resetNodeIdCounter() {
  nodeIdCounter = 0;
}

function createTextNode(): WidgetNode {
  return {
    id: generateNodeId('Text'),
    type: 'Text',
    props: {
      text: 'Welcome back',
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    children: [],
  };
}

function createButtonNode(): WidgetNode {
  return {
    id: generateNodeId('ElevatedButton'),
    type: 'ElevatedButton',
    props: {
      label: 'Continue',
      backgroundColor: '#111827',
      foregroundColor: '#FFFFFF',
    },
    children: [],
  };
}

function createColumnNode(): WidgetNode {
  return {
    id: generateNodeId('Column'),
    type: 'Column',
    props: {
      padding: 16,
      gap: 12,
      mainAxisAlignment: 'center',
      crossAxisAlignment: 'stretch',
    },
    children: [createTextNode(), createButtonNode()],
  };
}

export function createDefaultDocument(): ScreenDocument {
  resetNodeIdCounter();
  return {
    version: 1,
    screen: {
      id: 'screen_root',
      name: 'LoginScreen',
      root: {
        id: generateNodeId('Scaffold'),
        type: 'Scaffold',
        props: {
          backgroundColor: '#F8FAFC',
        },
        children: [
          {
            slot: 'body',
            node: createColumnNode(),
          },
        ],
      },
    },
  };
}

export function createWidgetNode(type: WidgetType): WidgetNode {
  const baseNode: WidgetNode = {
    id: generateNodeId(type),
    type,
    props: {},
    children: [],
  };

  switch (type) {
    case 'Text':
      return {
        ...baseNode,
        props: {
          text: 'New Text',
          fontSize: 16,
          fontWeight: 'normal',
        },
      };
    case 'ElevatedButton':
      return {
        ...baseNode,
        props: {
          label: 'Button',
          backgroundColor: '#111827',
          foregroundColor: '#FFFFFF',
        },
      };
    case 'TextField':
      return {
        ...baseNode,
        props: {
          hintText: 'Text field',
          labelText: '',
          obscureText: false,
        },
      };
    case 'Column':
      return {
        ...baseNode,
        props: {
          padding: 8,
          gap: 8,
          mainAxisAlignment: 'start',
          crossAxisAlignment: 'stretch',
        },
      };
    case 'Row':
      return {
        ...baseNode,
        props: {
          padding: 8,
          gap: 8,
          mainAxisAlignment: 'start',
          crossAxisAlignment: 'center',
        },
      };
    case 'Container':
      return {
        ...baseNode,
        props: {
          padding: 16,
          backgroundColor: '#FFFFFF',
        },
      };
    case 'Card':
      return {
        ...baseNode,
        props: {
          padding: 16,
          elevation: 2,
          borderRadius: 8,
        },
      };
    case 'Stack':
      return {
        ...baseNode,
        props: {
          padding: 0,
        },
      };
    case 'ListView':
      return {
        ...baseNode,
        props: {
          padding: 8,
          gap: 8,
          scrollDirection: 'vertical',
        },
      };
    case 'Image':
      return {
        ...baseNode,
        props: {
          src: 'https://via.placeholder.com/200',
          width: 200,
          height: 150,
          fit: 'cover',
        },
      };
    case 'Icon':
      return {
        ...baseNode,
        props: {
          icon: 'star',
          size: 24,
          color: '#000000',
        },
      };
    case 'Spacer':
      return {
        ...baseNode,
        props: {
          flex: 1,
        },
      };
    case 'Scaffold':
      return {
        ...baseNode,
        props: {
          backgroundColor: '#FFFFFF',
        },
        children: [
          {
            slot: 'body',
            node: createColumnNode(),
          },
        ],
      };
    default:
      return baseNode;
  }
}
