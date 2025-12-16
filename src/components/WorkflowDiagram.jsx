import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

export default function WorkflowDiagram({ gitState }) {
  const isActive = (stage) => gitState.activeStage === stage;

  const baseNodeStyle = {
    padding: 14,
    borderRadius: 10,
    border: "2px solid #1e293b",
    fontWeight: 600,
    background: "#020617",
    color: "#e5e7eb",
    width: 160,
    textAlign: "center",
  };

  const nodeStyle = (stage, glowColor) => ({
    ...baseNodeStyle,
    boxShadow: isActive(stage)
      ? `0 0 18px 4px ${glowColor}`
      : "none",
    transition: "box-shadow 0.3s ease",
    opacity: gitState.activeStage && !isActive(stage) ? 0.6 : 1,
  });

  const nodes = [
    {
      id: "working",
      position: { x: 100, y: 140 },
      data: { label: `Working (${gitState.working.length})` },
      style: nodeStyle("working", "rgba(34,197,94,0.9)"),
      draggable: false,
    },
    {
      id: "staging",
      position: { x: 360, y: 140 },
      data: { label: `Staging (${gitState.staging.length})` },
      style: nodeStyle("staging", "rgba(245,158,11,0.9)"),
      draggable: false,
    },
    {
      id: "local",
      position: { x: 620, y: 140 },
      data: { label: `Local (${gitState.local.length})` },
      style: nodeStyle("local", "rgba(59,130,246,0.9)"),
      draggable: false,
    },
    {
      id: "remote",
      position: { x: 880, y: 140 },
      data: { label: `Remote (${gitState.remote.length})` },
      style: nodeStyle("remote", "rgba(168,85,247,0.9)"),
      draggable: false,
    },
  ];

  const edges = [
    {
      id: "e1",
      source: "working",
      target: "staging",
      style: { stroke: "#475569", strokeWidth: 2 },
    },
    {
      id: "e2",
      source: "staging",
      target: "local",
      style: { stroke: "#475569", strokeWidth: 2 },
    },
    {
      id: "e3",
      source: "local",
      target: "remote",
      style: { stroke: "#475569", strokeWidth: 2 },
    },
  ];

  return (
    <div className="h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag={false}
        panOnScroll={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling
      />
    </div>
  );
}
