"use client";

import { Bell, Search, Zap } from "lucide-react";
import { useState } from "react";

export default function TopBar() {
  const [demoRunning, setDemoRunning] = useState(false);

  const startDemo = async () => {
    try {
      setDemoRunning(true);
      await fetch("http://localhost:8000/api/demo/start", { method: "POST" });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="h-16 px-6 bg-background border-b border-border/50 flex items-center justify-between z-10 sticky top-0">
      <div className="flex-1 flex items-center">
        <div className="relative w-full max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-secondary-foreground" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-border rounded-md leading-5 bg-card text-foreground placeholder-secondary-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
            placeholder="Search users, assets, incidents, CVEs..."
          />
        </div>
      </div>
      
      <div className="ml-4 flex items-center space-x-4">
        <button 
          onClick={startDemo}
          disabled={demoRunning}
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all ${
            demoRunning 
              ? "bg-accent/20 text-accent cursor-not-allowed border border-accent/30" 
              : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          }`}
        >
          <Zap className="w-4 h-4 mr-2" />
          {demoRunning ? "Simulation Active" : "Start Demo Simulation"}
        </button>
        
        <button className="relative p-2 rounded-full text-secondary-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-destructive ring-2 ring-background"></span>
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
