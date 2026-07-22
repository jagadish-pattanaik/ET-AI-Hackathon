"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ShieldAlert, 
  LayoutDashboard, 
  Search, 
  Activity, 
  Network, 
  Radar, 
  Settings,
  FileText
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const navigation = [
    { name: "Executive Overview", href: "/executive", icon: LayoutDashboard },
    { name: "Live SOC", href: "/", icon: ShieldAlert },
    { name: "Investigations", href: "/investigations", icon: Search },
    { name: "Threat Intelligence", href: "/threat-intel", icon: Radar },
    { name: "Digital Twin", href: "/digital-twin", icon: Network },
    { name: "Vulnerabilities", href: "/vulnerabilities", icon: Activity },
    { name: "Reports", href: "/reports", icon: FileText },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex flex-col w-64 bg-card border-r border-border/50 h-full">
      <div className="flex items-center h-16 px-6 border-b border-border/50">
        <ShieldAlert className="w-8 h-8 text-primary mr-3" />
        <span className="font-bold text-lg tracking-tight text-foreground">CyberResilience</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-secondary-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 flex-shrink-0 ${isActive ? "text-primary" : "text-secondary-foreground"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="p-4 border-t border-border/50">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-medium text-foreground">JD</span>
          </div>
          <div className="ml-3 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">Jane Doe</p>
            <p className="text-xs text-secondary-foreground truncate">Senior Analyst</p>
          </div>
        </div>
      </div>
    </div>
  );
}
