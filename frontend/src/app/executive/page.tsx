"use client";

import { useEffect, useState } from "react";
import { 
  BarChart, 
  TrendingUp, 
  ShieldCheck, 
  ArrowUpRight, 
  Activity, 
  PieChart 
} from "lucide-react";

interface Summary {
  overall_score: number;
  active_incidents: number;
  assets_at_risk: number;
  threat_level: string;
}

export default function ExecutiveOverview() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/executive/summary")
      .then(res => res.json())
      .then(data => setSummary(data))
      .catch(e => console.error(e));
  }, []);

  if (!summary) return <div className="p-8 text-secondary-foreground">Loading Executive Summary...</div>;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Executive Overview</h1>
        <p className="text-sm text-secondary-foreground mt-1">High-level summary of organizational cyber health and business risk.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-secondary-foreground">Overall Security Posture</h3>
            <ShieldCheck className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold">{summary.overall_score}/100</div>
          <p className="text-xs text-green-500 mt-2 flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" /> +2 points (7 days)
          </p>
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-secondary-foreground">Current Threat Level</h3>
            <Activity className="w-5 h-5 text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-orange-500">{summary.threat_level}</div>
          <p className="text-xs text-secondary-foreground mt-2">Due to active APT campaigns</p>
        </div>

        <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-secondary-foreground">Active Incidents</h3>
            <BarChart className="w-5 h-5 text-destructive" />
          </div>
          <div className="text-3xl font-bold text-destructive">{summary.active_incidents}</div>
          <p className="text-xs text-destructive mt-2 flex items-center">Requires executive review</p>
        </div>

        <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-secondary-foreground">Assets at Risk</h3>
            <PieChart className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold text-accent">{summary.assets_at_risk}</div>
          <p className="text-xs text-secondary-foreground mt-2 flex items-center">
            <ArrowUpRight className="w-3 h-3 mr-1" /> Estimated $1.2M impact
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">ROI & Security Investment</h2>
          <div className="space-y-4">
            <div className="p-4 bg-secondary/30 rounded-lg border border-border/50">
              <h3 className="text-sm font-medium text-primary mb-1">Mean Time To Detect (MTTD)</h3>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold">2.4 hours</span>
                <span className="text-sm text-green-500 mb-1 flex items-center">-42% vs last quarter</span>
              </div>
            </div>
            <div className="p-4 bg-secondary/30 rounded-lg border border-border/50">
              <h3 className="text-sm font-medium text-primary mb-1">Mean Time To Respond (MTTR)</h3>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold">18 mins</span>
                <span className="text-sm text-green-500 mb-1 flex items-center">-65% vs last quarter</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Recommended Executive Actions</h2>
          <div className="space-y-3">
            <div className="p-3 border border-border/50 rounded-lg flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium">Approve Network Segmentation Policy</h4>
                <p className="text-xs text-secondary-foreground">Prevents lateral movement in HR.</p>
              </div>
              <button className="px-3 py-1.5 bg-secondary text-foreground text-xs rounded hover:bg-secondary/80">Review</button>
            </div>
            <div className="p-3 border border-border/50 rounded-lg flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-destructive">Emergency Patch: VPN Gateway</h4>
                <p className="text-xs text-secondary-foreground">CVE-2025-1024 affects 4 critical assets.</p>
              </div>
              <button className="px-3 py-1.5 bg-primary text-primary-foreground text-xs rounded hover:bg-primary/90">Authorize</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
