import { createContext, memo, useContext } from "react";
import { Handle, NodeProps, Position } from "@xyflow/react";
import { GraphNode } from "./types";

const LABEL_PALETTE = [
  "#F17272", // red
  "#6DCE9E", // green
  "#68BDF6", // blue
  "#F79767", // orange
  "#C990C0", // purple
  "#57C7E3", // cyan
  "#F16667", // crimson
  "#D9C8AE", // tan
  "#8DCC93", // mint
  "#ECB5C9", // pink
];

/** Deterministically maps a Neo4j label string to a color from LABEL_PALETTE via a hash. */
function labelColor(label: string): string {
  let hash = 0;
  for (let i = 0; i < label.length; i++)
    hash = label.charCodeAt(i) + ((hash << 5) - hash);
  return LABEL_PALETTE[Math.abs(hash) % LABEL_PALETTE.length];
}

/** Context providing the set of highlighted node IDs. Null means no selection is active. */
export const HighlightedIdsContext = createContext<Set<string> | null>(null);

/** Renders a circular Neo4j node colored by its first label. Applies a black border when the node is in the highlighted set. */
export const GraphNodeComponent = memo(function GraphNodeComponent({
  id,
  data,
}: NodeProps<GraphNode>) {
  const highlightedIds = useContext(HighlightedIdsContext);
  const color = labelColor(data.labels[0] ?? "");
  const highlighted = highlightedIds?.has(id) ?? false;
  return (
    <>
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      <div
        style={{
          width: 80,
          height: 80,
          background: color,
          border: highlighted ? "3px solid #000" : `2px solid ${color}`,
          borderRadius: "50%",
          color: "#fff",
          fontWeight: 600,
          textShadow: "0 1px 2px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            maxWidth: "75%",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {data.labels.join(" : ") + " - " + data.properties.id.stringified}
        </span>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
    </>
  );
});
