import {
  BaseEdge,
  EdgeLabelRenderer,
  EdgeProps,
  getStraightPath,
  InternalNode,
  Position,
  useInternalNode,
} from "@xyflow/react";
import { GraphEdge } from "./types";

/** Returns the absolute center coordinates of a node. */
function getNodeCenter(node: InternalNode) {
  const w = node.measured?.width ?? 0;
  const h = node.measured?.height ?? 0;
  return {
    x: node.internals.positionAbsolute.x + w / 2,
    y: node.internals.positionAbsolute.y + h / 2,
  };
}

/** Returns the point where the line from intersectionNode's center to targetNode's center crosses intersectionNode's border. */
function getNodeIntersection(
  intersectionNode: InternalNode,
  targetNode: InternalNode,
) {
  const w = (intersectionNode.measured?.width ?? 0) / 2;
  const h = (intersectionNode.measured?.height ?? 0) / 2;
  const { x: x2, y: y2 } = getNodeCenter(intersectionNode);
  const { x: x1, y: y1 } = getNodeCenter(targetNode);

  const xx1 = (x1 - x2) / (2 * w) - (y1 - y2) / (2 * h);
  const yy1 = (x1 - x2) / (2 * w) + (y1 - y2) / (2 * h);
  const a = 1 / (Math.abs(xx1) + Math.abs(yy1) || 1);
  const xx3 = a * xx1;
  const yy3 = a * yy1;

  return {
    x: w * (xx3 + yy3) + x2,
    y: h * (-xx3 + yy3) + y2,
  };
}

/** Maps an intersection point on a node's border to the nearest Position enum value (Top/Right/Bottom/Left). */
function getEdgePosition(
  node: InternalNode,
  point: { x: number; y: number },
): Position {
  const nx = Math.round(node.internals.positionAbsolute.x);
  const ny = Math.round(node.internals.positionAbsolute.y);
  const px = Math.round(point.x);
  const py = Math.round(point.y);
  const w = node.measured?.width ?? 0;
  const h = node.measured?.height ?? 0;

  if (px <= nx + 1) return Position.Left;
  if (px >= nx + w - 1) return Position.Right;
  if (py <= ny + 1) return Position.Top;
  if (py >= ny + h - 1) return Position.Bottom;
  return Position.Top;
}

/** Computes the floating edge start/end coordinates and positions for a source→target node pair. */
function getEdgeParams(source: InternalNode, target: InternalNode) {
  const sourcePoint = getNodeIntersection(source, target);
  const targetPoint = getNodeIntersection(target, source);
  return {
    sx: sourcePoint.x,
    sy: sourcePoint.y,
    tx: targetPoint.x,
    ty: targetPoint.y,
    sourcePos: getEdgePosition(source, sourcePoint),
    targetPos: getEdgePosition(target, targetPoint),
  };
}

/** Custom edge that connects to the nearest point on each node's border rather than a fixed handle. Renders the relationship type as a mid-edge label. */
export function FloatingEdge({
  id,
  source,
  target,
  data,
  markerEnd,
  style,
}: EdgeProps<GraphEdge>) {
  const sourceNode = useInternalNode(source);
  const targetNode = useInternalNode(target);

  if (!sourceNode || !targetNode) return null;

  const { sx, sy, tx, ty } = getEdgeParams(sourceNode, targetNode);
  const [edgePath, labelX, labelY] = getStraightPath({
    sourceX: sx,
    sourceY: sy,
    targetX: tx,
    targetY: ty,
  });

  return (
    <>
      <BaseEdge id={id} path={edgePath} markerEnd={markerEnd} style={style} />
      {data?.relType && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
              background: "#fff",
              border: "1px solid #aaa",
              borderRadius: 4,
              padding: "2px 6px",
              fontSize: 11,
              pointerEvents: "all",
            }}
            className="nodrag nopan"
          >
            {data.relType}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}
