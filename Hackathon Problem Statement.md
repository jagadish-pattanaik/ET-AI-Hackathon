AI-Driven Cyber Resilience for Critical National
Infrastructure
Theme: Cybersecurity / Industrial Intelligence / National Security
PROBLEM CONTEXT
Critical national infrastructure has become a primary target for sophisticated cyber actors — and
India's public institutions have borne the brunt of this over the past two years. CERT-In reported
handling over 1.59 million cybersecurity incidents in 2023, a figure that has continued to climb through
2024-25. The pattern of high-profile attacks is deeply concerning: AIIMS Delhi was paralysed for over
two weeks by ransomware in 2022; in 2024, CBSE suffered a data breach affecting examination
records; and in early 2026, a coordinated cyberattack targeted CBSE's digital infrastructure ahead of
board examinations, compromising student data and forcing emergency system shutdowns across
multiple states — an incident that exposed how exposed government education systems remain
despite repeated warnings. India's National Cyber Security Policy acknowledges that over 70% of
government entities operate on end-of-life IT infrastructure, meaning attackers are not working hard
to find entry points. The deeper problem is detection speed. Most public sector organisations discover
breaches only after significant damage has occurred — weeks or months after initial infiltration.
Advanced persistent threats (APTs) deliberately operate at low-and-slow speeds designed to evade
signature-based detection. What is needed is a behavioural intelligence layer that detects anomalies
from how systems normally behave, not from whether they match a known malware signature —
because by the time a signature exists, the attack has already succeeded somewhere.
CHALLENGE STATEMENT
Build an AI-powered Cyber Resilience platform for critical national infrastructure that autonomously
detects behavioural anomalies, correlates weak signals across heterogeneous IT and OT
environments, maps attack progression against known threat frameworks, and orchestrates
containment actions — compressing the time from initial compromise to detection and response from
weeks to hours.
WHAT YOU MAY BUILD
Participants may explore areas such as:
• Behavioural Anomaly Detection Engine — Multi-agent AI system that builds baseline
behavioural profiles for users, devices, and network segments — then continuously scores
deviations from those baselines across log data, network flows, and endpoint telemetry,
without relying on known malware signatures.
• APT Campaign Attribution & Prediction Agent — AI agent trained on MITRE ATT&CK
framework, CERT-In advisories, and threat actor TTPs that maps observed attack patterns to
known campaigns, predicts likely next-stage moves, and generates specific defensive actions
tailored to the organisation's architecture.
• Autonomous Incident Response Orchestrator — AI-driven SOAR layer that executes preapproved containment playbooks — isolate endpoint, revoke credential, block IP, snapshot
VM state — within seconds of high-confidence threat confirmation, with human escalation
gates for decisions above defined blast radius thresholds.
• Government Infrastructure Vulnerability Prioritisation — AI agent that continuously maps
the organisation's asset inventory against live CVE feeds, contextualises exploitability given
the specific network topology and observed threat actor profiles, and generates a dynamic,
risk-ranked remediation queue — addressing the reality that government teams cannot
patch everything at once.
• Cyber Resilience Digital Twin — AI-generated simulation of the organisation's security
architecture that enables attack path modelling, red team scenario testing, and impact
assessment of proposed security investments — all without touching live production
systems.
These examples are illustrative only.
SUGGESTED TECHNOLOGIES
• Agentic AI / Multi-Agent Systems
• Unsupervised Anomaly Detection (user and entity behaviour analytics)
• Graph AI (attack path analysis, lateral movement detection)
• RAG over threat intelligence, CVE databases, and CERT-In advisories
• Knowledge Graphs (MITRE ATT&CK TTP mapping)
• SOAR Integration & Response Automation
EXPECTED DELIVERABLES
• Working Prototype
• Architecture Diagram
• Presentation Deck
• Demo Video
Evaluation Focus Anomaly detection rate and false positive rate on benchmark datasets, APT attribution
accuracy at MITRE ATT&CK technique level, incident response automation coverage (percentage of
playbook steps executable autonomously), MTTD/MTTR improvement versus baseline SOC, and full
auditability of every automated action taken.
JUDGING CRITERIA
Criteria Weight
Innovation 25%
Business Impact 25%
Technical Excellence 20%
Scalability 15%
User Experience 15