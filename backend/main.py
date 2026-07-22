from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import mock_data

app = FastAPI(title="Cyber Resilience Platform API")

# Allow CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    return {"status": "ok"}

@app.get("/api/dashboard/summary", response_model=mock_data.DashboardSummary)
async def get_dashboard_summary():
    return mock_data.MOCK_DASHBOARD

@app.get("/api/executive/summary", response_model=mock_data.DashboardSummary)
async def get_executive_summary():
    return mock_data.MOCK_DASHBOARD # Reusing for hackathon prototype

@app.get("/api/incidents/live", response_model=List[mock_data.Incident])
async def get_live_incidents():
    return mock_data.MOCK_INCIDENTS

@app.get("/api/incidents", response_model=List[mock_data.Incident])
async def get_all_incidents():
    return mock_data.MOCK_INCIDENTS

@app.get("/api/incidents/{incident_id}", response_model=mock_data.Incident)
async def get_incident(incident_id: str):
    for inc in mock_data.MOCK_INCIDENTS:
        if inc.id == incident_id:
            return inc
    return mock_data.MOCK_INCIDENTS[0]

@app.get("/api/incidents/{incident_id}/alerts", response_model=List[mock_data.Alert])
async def get_incident_alerts(incident_id: str):
    return [a for a in mock_data.MOCK_ALERTS if a.incident_id == incident_id]

@app.get("/api/graph/{incident_id}")
async def get_attack_graph(incident_id: str):
    return {
        "nodes": mock_data.MOCK_GRAPH_NODES,
        "edges": mock_data.MOCK_GRAPH_EDGES
    }

@app.get("/api/vulnerabilities", response_model=List[mock_data.Vulnerability])
async def get_vulnerabilities():
    return mock_data.MOCK_VULNERABILITIES

@app.get("/api/threat-intel", response_model=mock_data.ThreatIntel)
async def get_threat_intel():
    return mock_data.MOCK_THREAT_INTEL

@app.get("/api/reports", response_model=List[mock_data.Report])
async def get_reports():
    return mock_data.MOCK_REPORTS

@app.post("/api/demo/start")
async def start_demo():
    mock_data.demo_state.is_running = True
    mock_data.demo_state.step = 0
    return {"status": "demo started"}

@app.post("/api/playbooks/execute")
async def execute_playbook(action: dict):
    return {"status": "success", "action": action, "message": "Playbook executed successfully. Containment in progress."}
