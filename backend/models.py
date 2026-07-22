from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

class Incident(BaseModel):
    id: str
    title: str
    severity: str # "Critical", "High", "Medium", "Low"
    status: str # "Active", "Contained", "Resolved"
    confidence: float # 0.0 to 1.0
    detected_at: datetime
    affected_assets: int
    attack_stage: str # "Reconnaissance", "Initial Access", "Execution", "Lateral Movement", "Exfiltration"
    description: str

class Alert(BaseModel):
    id: str
    incident_id: Optional[str]
    title: str
    severity: str
    timestamp: datetime
    source: str
    description: str

class DashboardSummary(BaseModel):
    overall_score: int
    active_incidents: int
    critical_alerts: int
    assets_at_risk: int
    mttd_improvement: str
    mttr_improvement: str
    threat_level: str

class GraphNode(BaseModel):
    id: str
    label: str
    type: str
    compromised: bool

class GraphEdge(BaseModel):
    source: str
    target: str
    label: str

class Vulnerability(BaseModel):
    cve_id: str
    title: str
    severity: str
    cvss_score: float
    affected_assets: int
    business_impact: str
    patch_priority: str
    status: str

class ThreatIntel(BaseModel):
    actor: str
    confidence: float
    description: str
    techniques: List[str]
    advisories: List[str]

class Report(BaseModel):
    id: str
    title: str
    type: str
    date_generated: datetime
    summary: str
