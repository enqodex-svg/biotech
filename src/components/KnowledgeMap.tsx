"use client";

import { useMemo, useState } from "react";
import type { KnowledgeGraph } from "@/content/types";

const groups = ["All", "foundations", "cells", "regulation", "tools", "aging", "therapy"];

const labels: Record<string, string> = {
  All: "All",
  foundations: "Foundations",
  cells: "Cells",
  regulation: "Regulation",
  tools: "Tools",
  aging: "Aging",
  therapy: "Therapy",
};

export function KnowledgeMap({ graph }: { graph: KnowledgeGraph }) {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleNodes = useMemo(() => {
    if (filter === "All") return graph.nodes;
    return graph.nodes.filter((node) => node.group === filter);
  }, [filter, graph]);

  const visibleIds = new Set(visibleNodes.map((node) => node.id));
  const visibleEdges = useMemo(
    () => graph.edges.filter((edge) => visibleIds.has(edge.source) || visibleIds.has(edge.target)),
    [graph, visibleIds]
  );

  const selected = graph.nodes.find((node) => node.id === selectedId) ?? null;
  const selectedEdges = selected
    ? graph.edges.filter((edge) => edge.source === selected.id || edge.target === selected.id)
    : [];

  const position = (index: number) => ({
    x: 90 + (index % 5) * 125,
    y: 110 + Math.floor(index / 5) * 95,
  });

  return (
    <section className="knowledge-layout">
      <div className="panel map-panel">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Interactive map</p>
            <h2 className="mt-1 text-2xl">Knowledge map</h2>
          </div>
          <div className="letter-filter" role="group" aria-label="Filter knowledge map">
            {groups.map((group) => (
              <button
                key={group}
                type="button"
                className="filter-btn"
                aria-pressed={filter === group}
                onClick={() => setFilter(group)}
              >
                {labels[group] ?? group}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 720 470" role="group" aria-label="Interactive knowledge map">
          <rect width="720" height="470" rx="18" fill="#06130f" />
          {visibleEdges.map((edge, index) => {
            const source = graph.nodes.find((node) => node.id === edge.source);
            const target = graph.nodes.find((node) => node.id === edge.target);
            if (!source || !target) return null;
            const s = position(graph.nodes.indexOf(source));
            const t = position(graph.nodes.indexOf(target));
            return (
              <line
                key={`${edge.source}-${edge.target}-${index}`}
                className="map-edge"
                x1={s.x}
                y1={s.y}
                x2={t.x}
                y2={t.y}
              />
            );
          })}

          {visibleNodes.map((node, index) => {
            const { x, y } = position(index);
            const selected = selectedId === node.id;
            return (
              <g
                key={node.id}
                className="map-node"
                role="button"
                tabIndex={0}
                aria-label={`${node.label}, ${node.kind}, ${node.group}`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={selected ? 22 : 17}
                  fill={selected ? "rgba(143,214,180,0.28)" : "rgba(79,179,173,0.12)"}
                  stroke={selected ? "#8fd6b4" : "#4fb3ad"}
                  strokeWidth={selected ? 3 : 1.5}
                />
                <text x={x} y={y + 4} textAnchor="middle" fill="#e9f5f1" fontSize="11">
                  {node.label.length > 14 ? `${node.label.slice(0, 13)}…` : node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="readout">
            <span>Visible nodes</span>
            <strong>{visibleNodes.length}</strong>
          </div>
          <div className="readout">
            <span>Visible connections</span>
            <strong>{visibleEdges.length}</strong>
          </div>
        </div>
      </div>

      <aside className="panel p-4">
        <h3 className="text-lg">Selected concept</h3>
        {selected ? (
          <div className="mt-2">
            <p className="font-semibold">{selected.label}</p>
            <p className="tiny muted">
              {selected.kind} · {selected.group}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {selectedEdges.map((edge) => {
                const other = edge.source === selected.id ? edge.target : edge.source;
                const label = graph.nodes.find((node) => node.id === other)?.label ?? other;
                return (
                  <li key={`${edge.source}-${edge.target}`} className="border-b border-white/10 pb-2">
                    <button
                      type="button"
                      className="text-left text-cyan hover:text-emerald"
                      onClick={() => setSelectedId(other)}
                    >
                      {label}
                    </button>
                    <span className="muted"> ({edge.label})</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <p className="mt-2 text-sm text-[#cbd9d5]">
            Select a node or list item to inspect its connections. Click a connected concept to move.
          </p>
        )}

        <h3 className="mt-5 text-lg">Concept list</h3>
        <div className="map-list mt-2">
          {visibleNodes.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={selectedId === node.id}
            >
              <span className="block font-semibold">{node.label}</span>
              <span className="tiny muted">
                {node.kind} · {node.group}
              </span>
            </button>
          ))}
        </div>
      </aside>
    </section>
  );
}