"use client";

import { useEffect, useState } from "react";
import { FileText, Download, Calendar, ArrowRight } from "lucide-react";

interface Report {
  id: string;
  title: string;
  type: string;
  date_generated: string;
  summary: string;
}

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/reports")
      .then(res => res.json())
      .then(data => setReports(data))
      .catch(e => console.error(e));
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports & Analytics</h1>
          <p className="text-sm text-secondary-foreground mt-1">Export-ready reports summarizing security posture and incident responses.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md transition-colors text-sm font-medium">
          Generate New Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div key={report.id} className="bg-card p-6 rounded-xl border border-border/50 shadow-sm flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-3 ${report.type === 'Executive' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{report.title}</h3>
                  <span className="text-xs text-secondary-foreground">{report.type} Report • {report.id}</span>
                </div>
              </div>
              <button className="p-2 hover:bg-secondary rounded text-secondary-foreground hover:text-foreground transition-colors" title="Download PDF">
                <Download className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-sm text-foreground/80 mb-6 flex-1">
              {report.summary}
            </p>
            
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <div className="flex items-center text-xs text-secondary-foreground">
                <Calendar className="w-3.5 h-3.5 mr-1" />
                {new Date(report.date_generated).toLocaleDateString()}
              </div>
              <button className="text-xs text-primary hover:underline flex items-center font-medium">
                View Full Report <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
