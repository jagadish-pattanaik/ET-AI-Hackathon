"use client";

import { useEffect, useState } from "react";
import { Server, ShieldAlert, CheckCircle, Flame } from "lucide-react";

interface Vulnerability {
  cve_id: string;
  title: string;
  severity: string;
  cvss_score: number;
  affected_assets: number;
  business_impact: string;
  patch_priority: string;
  status: string;
}

export default function Vulnerabilities() {
  const [vulns, setVulns] = useState<Vulnerability[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/vulnerabilities")
      .then(res => res.json())
      .then(data => setVulns(data))
      .catch(e => console.error(e));
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full flex flex-col">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Vulnerability Intelligence</h1>
        <p className="text-sm text-secondary-foreground mt-1">Contextualized risk prioritization for remediation efforts.</p>
      </div>

      <div className="bg-card border border-border/50 rounded-xl overflow-hidden flex-1 flex flex-col">
        <div className="p-4 border-b border-border/50 bg-secondary/10 flex justify-between items-center">
          <h2 className="font-semibold flex items-center">
            <Flame className="w-5 h-5 mr-2 text-destructive" />
            Highest Risk Vulnerabilities
          </h2>
          <span className="text-xs text-secondary-foreground">Sorted by Patch Priority</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-secondary-foreground uppercase bg-secondary/20 border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-medium">CVE ID / Title</th>
                <th className="px-6 py-4 font-medium">Severity (CVSS)</th>
                <th className="px-6 py-4 font-medium">Business Impact</th>
                <th className="px-6 py-4 font-medium">Affected Assets</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {vulns.map((vuln) => (
                <tr key={vuln.cve_id} className="hover:bg-secondary/10 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground">{vuln.cve_id}</div>
                    <div className="text-xs text-secondary-foreground mt-0.5">{vuln.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold mr-2 ${
                        vuln.severity === 'Critical' ? 'bg-destructive/20 text-destructive border border-destructive/30' :
                        'bg-orange-500/20 text-orange-500 border border-orange-500/30'
                      }`}>
                        {vuln.severity}
                      </span>
                      <span className="text-secondary-foreground">{vuln.cvss_score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-medium ${vuln.business_impact === 'Critical' ? 'text-destructive' : 'text-orange-500'}`}>
                      {vuln.business_impact}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-foreground font-medium flex items-center">
                    <Server className="w-4 h-4 mr-2 text-secondary-foreground" />
                    {vuln.affected_assets}
                  </td>
                  <td className="px-6 py-4">
                    {vuln.status === 'Mitigated' ? (
                      <span className="flex items-center text-green-500 text-xs font-medium">
                        <CheckCircle className="w-3 h-3 mr-1" /> Mitigated
                      </span>
                    ) : (
                      <span className="flex items-center text-destructive text-xs font-medium">
                        <ShieldAlert className="w-3 h-3 mr-1" /> Unpatched
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`px-3 py-1.5 rounded text-xs font-bold ${
                      vuln.patch_priority === 'P0' ? 'bg-destructive text-destructive-foreground animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.3)]' :
                      'bg-orange-500 text-white'
                    }`}>
                      {vuln.patch_priority}
                    </span>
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
