"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { Network, Server, User, AlertTriangle, Play, Pause, RefreshCw } from "lucide-react";

// Dynamically import react-force-graph-2d since it uses canvas/window
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), { ssr: false });

interface GraphNode {
  id: string;
  label: string;
  type: string;
  compromised: boolean;
  x?: number;
  y?: number;
}

interface GraphEdge {
  source: string;
  target: string;
  label: string;
}

export default function DigitalTwin() {
  const [graphData, setGraphData] = useState<{ nodes: GraphNode[], links: any[] }>({ nodes: [], links: [] });
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Basic mock fetch
    fetch("http://localhost:8000/api/graph/INC-2026-001")
      .then(res => res.json())
      .then(data => {
        // Map edges to links for ForceGraph
        setGraphData({
          nodes: data.nodes,
          links: data.edges.map((e: GraphEdge) => ({ source: e.source, target: e.target, label: e.label }))
        });
      })
      .catch(e => console.error(e));
  }, []);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const drawNode = useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    const label = node.label;
    const fontSize = 12 / globalScale;
    ctx.font = `${fontSize}px Sans-Serif`;
    const textWidth = ctx.measureText(label).width;
    const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2); 
    
    ctx.fillStyle = 'rgba(15, 17, 21, 0.8)';
    ctx.fillRect(node.x - bckgDimensions[0] / 2, node.y - bckgDimensions[1] / 2, bckgDimensions[0], bckgDimensions[1]);
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = node.compromised ? '#ef4444' : (node.type === 'Threat Actor' ? '#f97316' : '#e2e8f0');
    ctx.fillText(label, node.x, node.y);
    node.__bckgDimensions = bckgDimensions;
  }, []);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Cyber Digital Twin</h1>
          <p className="text-sm text-secondary-foreground mt-1">Simulating organizational topology and attack propagation</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-secondary text-foreground hover:bg-secondary/80 rounded-md transition-colors text-sm font-medium">
            <RefreshCw className="w-4 h-4 mr-2" /> Reset Scenario
          </button>
          <button className="flex items-center px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md transition-colors text-sm font-medium shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <Play className="w-4 h-4 mr-2" /> Start Simulation
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-[500px]">
        
        {/* Controls / Info Panel */}
        <div className="bg-card border border-border/50 rounded-xl p-5 space-y-6">
          <div>
            <h3 className="font-semibold mb-3 flex items-center">
              <Network className="w-4 h-4 mr-2 text-primary" />
              Scenario Details
            </h3>
            <p className="text-sm text-secondary-foreground">
              Currently visualizing the active incident <strong>INC-2026-001</strong> (APT Lateral Movement). The graph shows compromised nodes in red.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Legend</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-[#f97316] mr-3"></div>
                <span>Threat Actor</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-[#e2e8f0] mr-3"></div>
                <span>Healthy Asset</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-destructive mr-3 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                <span>Compromised Asset</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Affected Departments</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded bg-secondary text-xs text-secondary-foreground">Human Resources</span>
              <span className="px-2.5 py-1 rounded bg-secondary text-xs text-secondary-foreground">Finance</span>
            </div>
          </div>
        </div>

        {/* Graph Canvas */}
        <div className="lg:col-span-3 bg-[#0a0c10] border border-border/50 rounded-xl relative overflow-hidden flex items-center justify-center" ref={containerRef}>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none"></div>
          
          {graphData.nodes.length > 0 && typeof window !== "undefined" ? (
            <ForceGraph2D
              graphData={graphData}
              width={dimensions.width}
              height={dimensions.height}
              nodeCanvasObject={drawNode}
              linkColor={() => 'rgba(255, 255, 255, 0.2)'}
              linkDirectionalParticles={2}
              linkDirectionalParticleSpeed={d => (d as any).label.includes('Lateral Movement') ? 0.01 : 0.005}
              linkDirectionalParticleWidth={2}
              linkDirectionalParticleColor={() => '#ef4444'}
              d3VelocityDecay={0.3}
            />
          ) : (
            <div className="text-secondary-foreground text-sm">Loading Topology...</div>
          )}
        </div>
      </div>
    </div>
  );
}
