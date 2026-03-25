import { Node, Edge } from "@xyflow/react";

export type PropertyValue = {
  stringified: string;
  type: string;
};

export type GraphNodeData = {
  labels: string[];
  properties: Record<string, PropertyValue>;
};

export type GraphEdgeData = {
  relType: string;
  properties: Record<string, PropertyValue>;
};

export type GraphNode = Node<GraphNodeData>;
export type GraphEdge = Edge<GraphEdgeData>;
