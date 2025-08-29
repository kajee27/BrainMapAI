import React from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { MindMapData, MindMapNode as CustomMindMapNode } from '../types';

interface SimpleMindMapProps {
  data: MindMapData;
}

const SimpleMindMap: React.FC<SimpleMindMapProps> = ({ data }) => {
  const [nodes, , onNodesChange] = useNodesState(data.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(data.edges);

  const onConnect = React.useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const getNodeStyle = (node: CustomMindMapNode) => {
    const baseStyle = {
      padding: '12px 16px',
      borderRadius: '8px',
      border: '2px solid',
      fontSize: '14px',
      fontWeight: '500',
      textAlign: 'center' as const,
      minWidth: '120px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    };

    const typeStyles = {
      main: {
        ...baseStyle,
        backgroundColor: '#eff6ff',
        borderColor: '#3b82f6',
        color: '#1e40af',
        fontSize: '16px',
        fontWeight: '600',
        minWidth: '150px',
      },
      concept: {
        ...baseStyle,
        backgroundColor: '#f3e8ff',
        borderColor: '#8b5cf6',
        color: '#5b21b6',
      },
      detail: {
        ...baseStyle,
        backgroundColor: '#ecfdf5',
        borderColor: '#10b981',
        color: '#047857',
        fontSize: '12px',
        minWidth: '100px',
      },
    };

    return typeStyles[node.type] || baseStyle;
  };

  const customNodes = nodes.map((node) => {
    const mindMapNode = node as CustomMindMapNode;
    return {
      ...mindMapNode,
      style: getNodeStyle(mindMapNode),
      data: {
        ...mindMapNode.data,
        label: (
          <div className="text-center">
            <div className="font-semibold mb-1">{mindMapNode.label}</div>
            {mindMapNode.data.content && (
              <div className="text-xs opacity-75 line-clamp-2">
                {mindMapNode.data.content}
              </div>
            )}
          </div>
        ),
      },
    };
  });

  const customEdges = edges.map((edge) => ({
    ...edge,
    style: {
      stroke: '#6b7280',
      strokeWidth: 2,
      strokeDasharray: edge.type === 'relationship' ? '5,5' : 'none',
    },
    labelStyle: {
      fill: '#6b7280',
      fontSize: '12px',
      fontWeight: '500',
    },
  }));

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={customNodes}
        edges={customEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        attributionPosition="bottom-left"
        style={{ background: '#fafafa' }}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
      >
        <Controls />
        <Background color="#e5e7eb" gap={20} />
      </ReactFlow>
    </div>
  );
};

export default SimpleMindMap;
