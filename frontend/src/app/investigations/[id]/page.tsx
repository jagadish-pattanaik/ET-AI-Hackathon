"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  ShieldAlert, 
  Clock, 
  Activity, 
  CheckCircle,
  Network,
  Cpu,
  Terminal,
  ShieldCheck
} from "lucide-react";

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

interface Alert {
  id: string;
  title: string;
  severity: string;
  timestamp: string;
  source: string;
  description: string;
}

export default function IncidentInvestigation({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  
  const [incident, setIncident] = useState<Incident | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [responseExecuting, setResponseExecuting] = useState(false);
  const [responseDone, setResponseDone] = useState(false);

  useEffect(() => {
    const fetchIncidentData = async () => {
      try {
        const [incRes, alertsRes] = await Promise.all([
          fetch(`http://localhost:8000/api/incidents/${id}`),
          fetch(`http://localhost:8000/api/incidents/${id}/alerts`)
        ]);
        if (incRes.ok) setIncident(await incRes.json());
        if (alertsRes.ok) setAlerts(await alertsRes.json());
      } catch (e) {
        console.error("Error fetching incident", e);
      }
    };
    fetchIncidentData();
  }, [id]);

  const executeContainment = async () => {
    setResponseExecuting(true);
    try {
      await fetch("http://localhost:8000/api/playbooks/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "Isolate HR-WS-12 and block IP 192.168.1.55" })
      });
      setTimeout(() => {
        setResponseExecuting(false);
        setResponseDone(true);
      }, 1500); // simulate delay
    } catch (e) {
      console.error(e);
      setResponseExecuting(false);
    }
  };

  if (!incident) {
    return <div className="flex items-center justify-center h-full text-secondary-foreground">Loading investigation...</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="flex items-center space-x-4">
        <Link href="/" className="p-2 hover:bg-secondary rounded-full transition-colors text-secondary-foreground hover:text-foreground">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold tracking-tight">{incident.title}</h1>
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
              incident.severity === 'Critical' ? 'bg-destructive/20 text-destructive border border-destructive/30' :
              incident.severity === 'High' ? 'bg-orange-500/20 text-orange-500 border border-orange-500/30' :
              'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
            }`}>
              {incident.severity}
            </span>
          </div>
          <p className="text-sm text-secondary-foreground mt-1">Incident ID: {incident.id} • Detected at {new Date(incident.detected_at).toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Details & Evidence */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Cpu className="w-5 h-5 mr-2 text-primary" />
              AI Behavioural Explanation
            </h2>
            <div className="bg-secondary/30 p-4 rounded-lg border border-border/50">
              <p className="text-sm leading-relaxed text-foreground/90">
                {incident.description}
              </p>
              <div className="mt-4 pt-4 border-t border-border/50 flex justify-between items-center text-sm">
                <span className="text-secondary-foreground">AI Confidence Score</span>
                <span className="font-semibold text-green-500">{(incident.confidence * 100).toFixed(0)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Terminal className="w-5 h-5 mr-2 text-secondary-foreground" />
              Correlated Weak Signals (Evidence)
            </h2>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-secondary/20 transition-colors">
                  <div className="mr-4 mt-1">
                    <Clock className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{alert.title}</h3>
                    <p className="text-xs text-secondary-foreground mt-1 mb-2">{alert.description}</p>
                    <div className="flex space-x-3 text-xs">
                      <span className="text-primary">{alert.source}</span>
                      <span className="text-secondary-foreground">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))}
              {alerts.length === 0 && <p className="text-sm text-secondary-foreground">No correlated alerts available.</p>}
            </div>
          </div>
        </div>

        {/* Right Column: Recommended Actions & Status */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Network className="w-5 h-5 mr-2 text-accent" />
              Attack Progression
            </h2>
            <div className="relative pl-6 space-y-6 before:absolute before:inset-y-0 before:left-2.5 before:w-px before:bg-border/50">
              <div className="relative">
                <div className="absolute -left-[1.6rem] w-3 h-3 rounded-full bg-border ring-4 ring-card"></div>
                <p className="text-sm font-medium text-secondary-foreground">Initial Access</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[1.6rem] w-3 h-3 rounded-full bg-border ring-4 ring-card"></div>
                <p className="text-sm font-medium text-secondary-foreground">Execution</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[1.6rem] w-3 h-3 rounded-full bg-accent ring-4 ring-accent/20"></div>
                <p className="text-sm font-bold text-accent">{incident.attack_stage}</p>
                <p className="text-xs text-secondary-foreground mt-1">Current estimated phase</p>
              </div>
              <div className="relative opacity-50">
                <div className="absolute -left-[1.6rem] w-3 h-3 rounded-full bg-border ring-4 ring-card border border-dashed"></div>
                <p className="text-sm font-medium text-secondary-foreground">Exfiltration (Predicted)</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl border border-primary/30 shadow-[0_0_20px_rgba(59,130,246,0.1)] p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <ShieldCheck className="w-5 h-5 mr-2 text-primary" />
              Recommended Response
            </h2>
            <div className="bg-background rounded-lg p-4 mb-4 border border-border/50">
              <h3 className="text-sm font-medium mb-2">Autonomous Containment Playbook</h3>
              <ul className="text-sm text-secondary-foreground space-y-2 list-disc list-inside">
                <li>Isolate HR-WS-12 from internal network</li>
                <li>Revoke authentication tokens for Jane Doe</li>
                <li>Block RPC traffic on DB-BILLING-01</li>
              </ul>
            </div>
            
            {!responseDone ? (
              <button 
                onClick={executeContainment}
                disabled={responseExecuting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 rounded-md transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {responseExecuting ? (
                  <>
                    <Activity className="w-4 h-4 mr-2 animate-spin" />
                    Executing Playbook...
                  </>
                ) : (
                  "Approve & Execute Action"
                )}
              </button>
            ) : (
              <div className="w-full bg-green-500/20 text-green-500 border border-green-500/30 font-medium py-2.5 rounded-md flex items-center justify-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Threat Contained Successfully
              </div>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
}
