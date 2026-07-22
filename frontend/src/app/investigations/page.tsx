"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Filter, AlertTriangle, ShieldCheck } from "lucide-react";

interface Incident {
  id: string;
  title: string;
  severity: string;
  status: string;
  confidence: number;
  detected_at: string;
  attack_stage: string;
}

export default function InvestigationsQueue() {
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/incidents")
      .then(res => res.json())
      .then(data => setIncidents(data))
      .catch(e => console.error(e));
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Investigations Queue</h1>
          <p className="text-sm text-secondary-foreground mt-1">Unified search and queue for all active and historical incidents.</p>
        </div>
        
        <div className="flex space-x-3">
          <div className="relative w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-secondary-foreground" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-border rounded-md leading-5 bg-card text-foreground placeholder-secondary-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="Search incidents..."
            />
          </div>
          <button className="flex items-center px-4 py-2 bg-secondary text-foreground rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-secondary-foreground uppercase bg-secondary/20 border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-medium">Incident ID / Title</th>
                <th className="px-6 py-4 font-medium">Severity</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">AI Confidence</th>
                <th className="px-6 py-4 font-medium">Attack Stage</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {incidents.map((incident) => (
                <tr key={incident.id} className="hover:bg-secondary/10 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground">{incident.title}</div>
                    <div className="text-xs text-secondary-foreground mt-0.5">{incident.id} • {new Date(incident.detected_at).toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      incident.severity === 'Critical' ? 'bg-destructive/20 text-destructive border border-destructive/30' :
                      incident.severity === 'High' ? 'bg-orange-500/20 text-orange-500 border border-orange-500/30' :
                      'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                    }`}>
                      {incident.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center text-xs font-medium ${incident.status === 'Active' ? 'text-destructive' : 'text-green-500'}`}>
                      {incident.status === 'Active' ? <AlertTriangle className="w-3 h-3 mr-1" /> : <ShieldCheck className="w-3 h-3 mr-1" />}
                      {incident.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-green-500 font-medium">{(incident.confidence * 100).toFixed(0)}%</span>
                  </td>
                  <td className="px-6 py-4 text-secondary-foreground">
                    {incident.attack_stage}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      href={`/investigations/${incident.id}`}
                      className="text-xs bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground px-3 py-1.5 rounded-md transition-colors inline-block"
                    >
                      Open Investigation
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
