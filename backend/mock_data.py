import datetime
from models import Incident, Alert, DashboardSummary, GraphNode, GraphEdge, Vulnerability, ThreatIntel, Report

def get_current_time():
    return datetime.datetime.now()

MOCK_DASHBOARD = DashboardSummary(
    overall_score=82,
    active_incidents=3,
    critical_alerts=12,
    assets_at_risk=45,
    mttd_improvement="42%",
    mttr_improvement="65%",
    threat_level="Elevated"
)

MOCK_INCIDENTS = [
    Incident(
        id="INC-2026-001",
        title="APT Lateral Movement Detected in Billing Network",
        severity="Critical",
        status="Active",
        confidence=0.92,
        detected_at=get_current_time() - datetime.timedelta(minutes=45),
        affected_assets=3,
        attack_stage="Lateral Movement",
        description="Correlated authentication anomalies and unexpected RPC connections indicate unauthorized lateral movement originating from the HR subnet towards the core billing servers."
    ),
    Incident(
        id="INC-2026-002",
        title="Suspicious Powershell Execution on Endpoint E-442",
        severity="High",
        status="Active",
        confidence=0.85,
        detected_at=get_current_time() - datetime.timedelta(hours=2),
        affected_assets=1,
        attack_stage="Execution",
        description="Behavioral analysis detected anomalous obfuscated PowerShell script execution following an uncommon Word document payload."
    ),
    Incident(
        id="INC-2026-003",
        title="Unusual Data Outbound from Database Server",
        severity="Medium",
        status="Resolved",
        confidence=0.74,
        detected_at=get_current_time() - datetime.timedelta(days=1),
        affected_assets=2,
        attack_stage="Exfiltration",
        description="Data transfer spike to unknown external IP detected during non-business hours."
    )
]

MOCK_ALERTS = [
    Alert(
        id="ALT-1001",
        incident_id="INC-2026-001",
        title="Multiple Failed Logins for Admin User",
        severity="Medium",
        timestamp=get_current_time() - datetime.timedelta(minutes=50),
        source="Active Directory",
        description="User administrator failed authentication 15 times within 2 minutes."
    ),
    Alert(
        id="ALT-1002",
        incident_id="INC-2026-001",
        title="Unusual RPC Connection",
        severity="High",
        timestamp=get_current_time() - datetime.timedelta(minutes=47),
        source="Network Firewall",
        description="Anomalous RPC connection detected between HR-WS-12 and DB-BILLING-01."
    )
]

MOCK_GRAPH_NODES = [
    GraphNode(id="ThreatActor", label="Unknown APT", type="Threat Actor", compromised=True),
    GraphNode(id="HR-WS-12", label="HR Workstation 12", type="Device", compromised=True),
    GraphNode(id="User-Jane", label="Jane Doe (HR)", type="User", compromised=True),
    GraphNode(id="DB-BILLING-01", label="Billing DB Server", type="Server", compromised=False),
]

# Generate healthy background nodes for the Digital Twin
for i in range(1, 26):
    node_type = "Device" if i % 3 != 0 else "Server"
    label = f"HR-WS-{12+i}" if node_type == "Device" else f"APP-SRV-{i}"
    MOCK_GRAPH_NODES.append(GraphNode(id=f"Node-{i}", label=label, type=node_type, compromised=False))

MOCK_GRAPH_EDGES = [
    GraphEdge(source="ThreatActor", target="HR-WS-12", label="Initial Access (Phishing)"),
    GraphEdge(source="HR-WS-12", target="User-Jane", label="Credential Theft"),
    GraphEdge(source="User-Jane", target="DB-BILLING-01", label="Attempted Lateral Movement (RPC)"),
]

# Connect healthy nodes randomly to create a realistic topology
import random
random.seed(42) # For deterministic layout
for i in range(1, 26):
    r = random.randint(1, 25)
    target = f"Node-{r}" if i != r else "DB-BILLING-01"
    # Connect some to the main DB to show it's a central server
    if random.random() > 0.7:
        target = "DB-BILLING-01"
    MOCK_GRAPH_EDGES.append(GraphEdge(source=f"Node-{i}", target=target, label="Normal Traffic"))

MOCK_VULNERABILITIES = [
    Vulnerability(
        cve_id="CVE-2025-1024",
        title="Zero-day Remote Code Execution in VPN Gateway",
        severity="Critical",
        cvss_score=9.8,
        affected_assets=4,
        business_impact="High",
        patch_priority="P0",
        status="Unpatched"
    ),
    Vulnerability(
        cve_id="CVE-2024-3094",
        title="XZ Utils Backdoor (Lateral Movement Risk)",
        severity="High",
        cvss_score=8.5,
        affected_assets=12,
        business_impact="Critical",
        patch_priority="P1",
        status="Mitigated"
    )
]

MOCK_THREAT_INTEL = ThreatIntel(
    actor="APT-29 (Cozy Bear)",
    confidence=0.88,
    description="The observed TTPs align strongly with historical campaigns attributed to APT-29, particularly the use of obfuscated PowerShell and targeted credential dumping prior to lateral movement via RPC.",
    techniques=["T1059.001 - PowerShell", "T1078 - Valid Accounts", "T1021.002 - SMB/Windows Admin Shares"],
    advisories=["CERT-In Advisory CIAD-2025-0042", "CISA Alert AA24-101A"]
)

MOCK_REPORTS = [
    Report(
        id="RPT-101",
        title="Weekly Executive Summary",
        type="Executive",
        date_generated=get_current_time() - datetime.timedelta(days=2),
        summary="Security posture improved by 4%. 3 critical incidents mitigated automatically."
    ),
    Report(
        id="RPT-102",
        title="Incident Analysis: INC-2026-001",
        type="Incident",
        date_generated=get_current_time() - datetime.timedelta(hours=5),
        summary="Detailed breakdown of the lateral movement attempt originating from HR-WS-12."
    )
]

class DemoState:
    def __init__(self):
        self.is_running = False
        self.step = 0
        
demo_state = DemoState()
