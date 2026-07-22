"use client";

import { Save, User, Bell, Shield, Database } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Platform Settings</h1>
        <p className="text-sm text-secondary-foreground mt-1">Manage organization configurations and integration parameters.</p>
      </div>

      <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          
          {/* Settings Sidebar */}
          <div className="w-full md:w-64 border-r border-border/50 bg-secondary/10 p-4 space-y-1">
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md bg-primary/10 text-primary transition-colors">
              <Shield className="w-4 h-4 mr-3" />
              Security Preferences
            </button>
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md text-secondary-foreground hover:bg-secondary/30 transition-colors">
              <Database className="w-4 h-4 mr-3" />
              Integrations (SIEM)
            </button>
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md text-secondary-foreground hover:bg-secondary/30 transition-colors">
              <User className="w-4 h-4 mr-3" />
              User Access
            </button>
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md text-secondary-foreground hover:bg-secondary/30 transition-colors">
              <Bell className="w-4 h-4 mr-3" />
              Notifications
            </button>
          </div>

          {/* Settings Content */}
          <div className="flex-1 p-6 space-y-8">
            <div>
              <h2 className="text-lg font-semibold mb-4 border-b border-border/50 pb-2">Autonomous Response Configuration</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium">Auto-Containment Threshold</h3>
                    <p className="text-xs text-secondary-foreground mt-0.5">Allow AI to autonomously execute playbooks when confidence exceeds this value.</p>
                  </div>
                  <select className="bg-secondary text-sm border border-border/50 rounded p-1.5 focus:outline-none">
                    <option>High (90%+)</option>
                    <option>Medium (75%+)</option>
                    <option>Manual Approval Only</option>
                  </select>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div>
                    <h3 className="text-sm font-medium">Maximum Blast Radius</h3>
                    <p className="text-xs text-secondary-foreground mt-0.5">Require human approval if containment affects more than X assets.</p>
                  </div>
                  <input 
                    type="number" 
                    defaultValue={5}
                    className="w-16 bg-secondary text-sm border border-border/50 rounded p-1.5 focus:outline-none text-center" 
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold mb-4 border-b border-border/50 pb-2">Threat Intelligence Feeds</h2>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-secondary border-border/50 text-primary focus:ring-primary" />
                  <span className="text-sm text-foreground">MITRE ATT&CK Framework Sync</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-secondary border-border/50 text-primary focus:ring-primary" />
                  <span className="text-sm text-foreground">CERT-In Live Advisories</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded bg-secondary border-border/50 text-primary focus:ring-primary" />
                  <span className="text-sm text-foreground">Custom STIX/TAXII Feed</span>
                </label>
              </div>
            </div>

            <div className="pt-6 flex justify-end">
              <button className="flex items-center px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md transition-colors text-sm font-medium shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <Save className="w-4 h-4 mr-2" /> Save Configuration
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
