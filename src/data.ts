import { MarkerType } from "@xyflow/react";
import { FloatingEdge } from "./FloatingEdge";
import { GraphNodeComponent } from "./GraphNode";
import { GraphEdge, GraphNode } from "./types";

export const ARROW_MARKER = {
  type: MarkerType.ArrowClosed,
  color: "#555",
  width: 20,
  height: 20,
};

export const nodeTypes = { graph: GraphNodeComponent };
export const edgeTypes = { floating: FloatingEdge };

export const graphNodes: GraphNode[] = [
  {
    id: "node1-rayq",
    type: "graph",
    position: { x: 0, y: 0 },
    data: {
      labels: ["Pokemon", "Legendary"],
      properties: {
        id: { stringified: "rayquaza", type: "string" },
        durationToWinBattle: {
          stringified: "P0M0DT0.000000001S",
          type: "duration",
        },
        favoriteColors: {
          stringified: '["red", "blue", "green"]',
          type: "list",
        },
        getsBeatBy: { stringified: "null", type: "null" },
        isAwesome: { stringified: "true", type: "boolean" },
        location: {
          stringified: "point({srid:1, x:100, y:200, z:300})",
          type: "point",
        },
        name: { stringified: '"Rayquaza"', type: "string" },
        weight: { stringified: "392.0", type: "float" },
      },
    },
  },
  {
    id: "node2-dragon",
    type: "graph",
    position: { x: 200, y: 100 },
    data: {
      labels: ["Type"],
      properties: {
        id: { stringified: "dragon", type: "string" },
        name: { stringified: "Dragon", type: "String" },
      },
    },
  },
  {
    id: "node3-flying",
    type: "graph",
    position: { x: 200, y: 200 },
    data: {
      labels: ["Type"],
      properties: {
        id: { stringified: "flying", type: "string" },
        name: { stringified: "Flying", type: "String" },
      },
    },
  },
];

export const graphEdges: GraphEdge[] = [
  {
    id: "rel1",
    type: "floating",
    source: "node1-rayq",
    target: "node2-dragon",
    markerEnd: ARROW_MARKER,
    data: { relType: "HAS_TYPE", properties: {} },
  },
  {
    id: "rel2",
    type: "floating",
    source: "node1-rayq",
    target: "node3-flying",
    markerEnd: ARROW_MARKER,
    data: { relType: "HAS_TYPE", properties: {} },
  },
];
