"use client";

import { useEffect, useState } from "react";
import { Radar, Shield, ExternalLink, Activity } from "lucide-react";

interface ThreatIntel {
  actor: string;
  confidence: number;
  description: string;
  techniques: string[];
  advisories: string[];
}

export default function ThreatIntelWorkspace() {
  const [intel, setIntel] = useState<ThreatIntel | null>(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/threat-intel")
      .then(res => res.json())
      .then(data => setIntel(data))
      .catch(e => console.error(e));
  }, []);

  if (!intel) return <div className="p-8 text-secondary-foreground">Loading Threat Intelligence...</div>;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Threat Intelligence & MITRE ATT&CK</h1>
        <p className="text-sm text-secondary-foreground mt-1">Contextualizing investigations with observed threat actor profiles and known frameworks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Threat Actor Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Radar className="w-5 h-5 mr-2 text-primary" />
              Attribution Summary
            </h2>
            <div className="space-y-4">
              <div>
                <span className="text-xs text-secondary-foreground uppercase tracking-wider">Identified Actor</span>
                <h3 className="text-xl font-bold text-destructive mt-1">{intel.actor}</h3>
              </div>
              
              <div className="p-4 bg-secondary/30 rounded-lg border border-border/50">
                <span className="text-xs text-secondary-foreground uppercase tracking-wider block mb-2">AI Confidence</span>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-secondary rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${intel.confidence * 100}%` }}></div>
                  </div>
                  <span className="font-semibold text-green-500">{(intel.confidence * 100).toFixed(0)}%</span>
                </div>
              </div>
              
              <div>
                <span className="text-xs text-secondary-foreground uppercase tracking-wider block mb-1">Context</span>
                <p className="text-sm text-foreground/80 leading-relaxed">{intel.description}</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-accent" />
              Related Advisories
            </h2>
            <ul className="space-y-3">
              {intel.advisories.map((advisory, i) => (
                <li key={i} className="flex items-start">
                  <ExternalLink className="w-4 h-4 mr-2 mt-0.5 text-secondary-foreground" />
                  <a href="#" className="text-sm text-primary hover:underline">{advisory}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* MITRE ATT&CK Mapping */}
        <div className="lg:col-span-2">
          <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm h-full">
            <h2 className="text-lg font-semibold mb-6 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-orange-500" />
              Observed MITRE ATT&CK Techniques
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Mocking a matrix-like view */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-border/50 pb-2">Initial Access</h3>
                <div className="p-3 bg-secondary/20 rounded border border-border/50 text-sm text-secondary-foreground">Spearphishing Attachment</div>
                <div className="p-3 bg-secondary/20 rounded border border-border/50 text-sm text-secondary-foreground">Valid Accounts</div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-border/50 pb-2">Execution</h3>
                <div className="p-3 bg-destructive/20 border border-destructive/30 rounded text-sm text-destructive font-medium shadow-[0_0_10px_rgba(239,68,68,0.1)]">
                  {intel.techniques[0]}
                  <span className="block text-xs mt-1 text-destructive/70">Observed in active incident</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-border/50 pb-2">Lateral Movement</h3>
                <div className="p-3 bg-destructive/20 border border-destructive/30 rounded text-sm text-destructive font-medium shadow-[0_0_10px_rgba(239,68,68,0.1)]">
                  {intel.techniques[2]}
                  <span className="block text-xs mt-1 text-destructive/70">Observed in active incident</span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-secondary/30 rounded-lg border border-border/50">
              <h4 className="text-sm font-medium mb-2">Mitigation Guidance</h4>
              <p className="text-sm text-secondary-foreground">
                Ensure PowerShell logging is enabled (Script Block Logging). Implement network segmentation to restrict SMB/RPC traffic between workstation subnets and core servers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
