"use client";

import { useEffect, useState } from "react";
import { 
  Shield, 
  AlertTriangle, 
  Activity, 
  Server, 
  TrendingUp, 
  TrendingDown,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

interface DashboardSummary {
  overall_score: number;
  active_incidents: number;
  critical_alerts: number;
  assets_at_risk: number;
  mttd_improvement: string;
  mttr_improvement: string;
  threat_level: string;
}

interface Incident {
  id: string;
  title: string;
  severity: string;
  status: string;
  confidence: number;
  detected_at: string;
  affected_assets: number;
  attack_stage: string;
  description: string;
}

export default function SOCDashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, incidentsRes] = await Promise.all([
          fetch("http://localhost:8000/api/dashboard/summary"),
          fetch("http://localhost:8000/api/incidents/live")
        ]);
        
        if (summaryRes.ok) setSummary(await summaryRes.json());
        if (incidentsRes.ok) setIncidents(await incidentsRes.json());
      } catch (e) {
        console.error("Error fetching data", e);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!summary) {
    return <div className="flex items-center justify-center h-full text-secondary-foreground">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Live Security Operations Center</h1>
        <div className="flex items-center space-x-2 text-sm text-secondary-foreground">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span>Monitoring Active</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card p-5 rounded-xl border border-border/50 shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-secondary-foreground">Overall Security Score</h3>
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-bold">{summary.overall_score}</div>
          <p className="text-xs text-green-500 flex items-center mt-2">
            <TrendingUp className="w-3 h-3 mr-1" /> +2 points this week
          </p>
        </div>

        <div className="bg-card p-5 rounded-xl border border-destructive/20 shadow-[0_0_15px_rgba(239,68,68,0.05)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-destructive/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-secondary-foreground">Active Incidents</h3>
            <AlertTriangle className="w-5 h-5 text-destructive animate-pulse" />
          </div>
          <div className="text-3xl font-bold text-destructive">{summary.active_incidents}</div>
          <p className="text-xs text-destructive flex items-center mt-2">
            <TrendingUp className="w-3 h-3 mr-1" /> Requires attention
          </p>
        </div>

        <div className="bg-card p-5 rounded-xl border border-border/50 shadow-sm relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-secondary-foreground">Assets at Risk</h3>
            <Server className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold text-accent">{summary.assets_at_risk}</div>
          <p className="text-xs text-secondary-foreground mt-2">Across 3 departments</p>
        </div>

        <div className="bg-card p-5 rounded-xl border border-border/50 shadow-sm relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-secondary-foreground">MTTR Improvement</h3>
            <Activity className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-green-500">{summary.mttr_improvement}</div>
          <p className="text-xs text-secondary-foreground mt-2">AI-driven automated response</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident Feed */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Active AI Investigations</h2>
            <Link href="/investigations" className="text-sm text-primary hover:underline flex items-center">
              View all <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="bg-card rounded-xl border border-border/50 shadow-sm divide-y divide-border/50">
            {incidents.map((incident) => (
              <div key={incident.id} className="p-5 hover:bg-secondary/30 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      incident.severity === 'Critical' ? 'bg-destructive/20 text-destructive border border-destructive/30' :
                      incident.severity === 'High' ? 'bg-orange-500/20 text-orange-500 border border-orange-500/30' :
                      'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                    }`}>
                      {incident.severity}
                    </span>
                    <h3 className="font-semibold text-lg">{incident.title}</h3>
                  </div>
                  <div className="text-sm text-secondary-foreground">
                    {new Date(incident.detected_at).toLocaleTimeString()}
                  </div>
                </div>
                
                <p className="text-sm text-secondary-foreground mb-4 line-clamp-2">
                  {incident.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex space-x-4 text-xs">
                    <span className="flex items-center text-accent">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mr-1.5"></span>
                      {incident.attack_stage}
                    </span>
                    <span className="flex items-center text-secondary-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                      AI Confidence: {(incident.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  
                  <Link 
                    href={`/investigations/${incident.id}`}
                    className="text-xs bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground px-3 py-1.5 rounded-md transition-colors"
                  >
                    Open Investigation
                  </Link>
                </div>
              </div>
            ))}
            {incidents.length === 0 && (
              <div className="p-8 text-center text-secondary-foreground">
                <Shield className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No active incidents detected.</p>
              </div>
            )}
          </div>
        </div>

        {/* Threat Prediction Panel */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Threat Prediction</h2>
          <div className="bg-card rounded-xl border border-border/50 shadow-sm p-5">
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">Organizational Risk</span>
                <span className="text-sm text-destructive">High</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-destructive h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            
            <div className="space-y-4 mt-6">
              <h3 className="text-sm font-medium text-secondary-foreground border-b border-border/50 pb-2">Predicted Attacker Objectives</h3>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary text-xs font-bold">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Data Exfiltration</p>
                  <p className="text-xs text-secondary-foreground">85% probability based on lateral movement towards DB-BILLING-01.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-secondary-foreground text-xs font-bold">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Privilege Escalation</p>
                  <p className="text-xs text-secondary-foreground">62% probability following credential theft on HR workstations.</p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-6 bg-secondary hover:bg-secondary/80 text-foreground text-sm font-medium py-2 rounded-md transition-colors">
              View Digital Twin Simulation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
