import { useState, useCallback, useMemo } from "react";
import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  NodeChange,
  EdgeChange,
  Connection,
  NodeMouseHandler,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { HighlightedIdsContext } from "./GraphNode";
import {
  nodeTypes,
  edgeTypes,
  graphNodes,
  graphEdges,
  ARROW_MARKER,
} from "./data";
import { GraphNode, GraphEdge } from "./types";

/** Root component. Manages node/edge state, click-based highlight selection, and renders the React Flow canvas. */
export default function App() {
  const [nodes, setNodes] = useState(graphNodes);
  const [edges, setEdges] = useState(graphEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const onNodesChange = useCallback(
    (changes: NodeChange<GraphNode>[]) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange<GraphEdge>[]) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((edgesSnapshot) =>
        addEdge(
          { ...params, type: "floating", markerEnd: ARROW_MARKER },
          edgesSnapshot,
        ),
      ),
    [],
  );

  const onNodeClick: NodeMouseHandler<GraphNode> = useCallback((_, node) => {
    console.log(
      `Node clicked: ${node.id} - ${node.data.labels.join(":")} - ${node.data.properties.id.stringified}`,
    );
    setSelectedNodeId((prev) => {
      console.log(
        "previously:",
        prev,
        "now:",
        prev === node.id ? null : node.id,
      );
      return prev === node.id ? null : node.id;
    });
  }, []);

  const onPaneClick = useCallback(() => setSelectedNodeId(null), []);

  const connectedIds = useMemo(() => {
    if (!selectedNodeId) return null;
    return new Set([selectedNodeId]);
  }, [selectedNodeId]);

  return (
    <HighlightedIdsContext.Provider value={connectedIds}>
      <div
        style={{
          width: "100vw",
          height: "100vh",
          background: "#fff",
          padding: 16,
          boxSizing: "border-box",
        }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          fitView
        />
      </div>
    </HighlightedIdsContext.Provider>
  );
}
