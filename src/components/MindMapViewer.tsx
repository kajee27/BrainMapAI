import React, { useState, useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { 
  Brain, 
  Download, 
  Share2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react';
import { MindMapData, MindMapNode as CustomMindMapNode } from '../types';

interface MindMapViewerProps {
  data: MindMapData;
}

const MindMapViewer: React.FC<MindMapViewerProps> = ({ data }) => {
  const [nodes, , onNodesChange] = useNodesState(data.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(data.edges);
  const [selectedLayout, setSelectedLayout] = useState(data.layout);
  const [showControls, setShowControls] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleLayoutChange = (layout: 'hierarchical' | 'radial' | 'force') => {
    setSelectedLayout(layout);
    // TODO: Implement layout change logic
    console.log('Changing layout to:', layout);
  };

  const handleExport = (format: 'png' | 'pdf' | 'svg') => {
    // TODO: Implement export functionality
    console.log('Exporting as:', format);
  };

  const handleShare = () => {
    // TODO: Implement sharing functionality
    console.log('Sharing mind map');
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleReset = () => {
    setZoomLevel(1);
    // TODO: Reset view to center
  };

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
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Mind Map</h2>
            <p className="text-sm text-gray-600">Interactive visualization of your concepts</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowControls(!showControls)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            title={showControls ? 'Hide Controls' : 'Show Controls'}
          >
            {showControls ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={handleZoomOut}
              className="p-1 rounded hover:bg-white transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="text-xs font-medium px-2 text-gray-600">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-1 rounded hover:bg-white transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={handleReset}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            title="Reset View"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Layout Selector */}
      <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Layout:</span>
          <div className="flex space-x-2">
            {(['hierarchical', 'radial', 'force'] as const).map((layout) => (
              <button
                key={layout}
                onClick={() => handleLayoutChange(layout)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  selectedLayout === layout
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {layout.charAt(0).toUpperCase() + layout.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleExport('png')}
            className="btn-outline text-sm px-3 py-1"
          >
            <Download className="h-4 w-4 mr-1" />
            Export PNG
          </button>
          <button
            onClick={handleShare}
            className="btn-secondary text-sm px-3 py-1"
          >
            <Share2 className="h-4 w-4 mr-1" />
            Share
          </button>
        </div>
      </div>

      {/* Mind Map Canvas */}
      <div className="border border-gray-200 rounded-lg overflow-hidden" style={{ height: '500px' }}>
        <ReactFlow
          nodes={customNodes}
          edges={customEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          attributionPosition="bottom-left"
          style={{ background: '#fafafa' }}
        >
          {showControls && <Controls />}
          <Background color="#e5e7eb" gap={20} />
        </ReactFlow>
      </div>

      {/* Legend */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Legend</h4>
        <div className="flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded border-2 border-blue-600"></div>
            <span className="text-gray-600">Main Concept</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-purple-500 rounded border-2 border-purple-600"></div>
            <span className="text-gray-600">Key Concept</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded border-2 border-green-600"></div>
            <span className="text-gray-600">Supporting Detail</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div className="bg-white p-3 rounded-lg border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">{nodes.length}</div>
          <div className="text-xs text-gray-600">Concepts</div>
        </div>
        <div className="bg-white p-3 rounded-lg border border-gray-200">
          <div className="text-2xl font-bold text-purple-600">{edges.length}</div>
          <div className="text-xs text-gray-600">Connections</div>
        </div>
        <div className="bg-white p-3 rounded-lg border border-gray-200">
          <div className="text-2xl font-bold text-green-600">{selectedLayout}</div>
          <div className="text-xs text-gray-600">Layout</div>
        </div>
      </div>
    </div>
  );
};

export default MindMapViewer;

