/**
 * PRIOVEX NOMAD QUANT — /work SUBPAGE MODULE v4.0.0 (https://wayline.priovex.app/work)
 * 214-Hub Hybrid Route Safety, Work-Along-the-Way & Start-From-Scratch Atlas (USA · Canada · Europe)
 * Powered by WorkQuant × MacroVex | Calibrated to Dec 2026 BEA RPP, BLS JOLTS, StatCan Q3 2026, Eurostat Q3 2026 & UK ONS Dec 2026
 * Stack: Cloudflare Workers Paid ($5/mo, 10,000 subrequests) + D1 + Shared Neon Postgres (HTTPS /sql)
 */

const APP_ID = "wayline";
const CANONICAL_ORIGIN = "https://wayline.priovex.app";
const VERSION = "4.0.0";
const MODEL_ID_FRESH = "macrovex_fresh_start_v4";
const BASELINE_WAGE = 36000;
const OPPORTUNITY_WAGE_FULL = 42000;

const PRIOR_NOS_WEIGHTS = {
  liveHiring: 0.30,
  nomadNetKeep: 0.25,
  entrySpeedFit: 0.20,
  safetyOvernight: 0.15,
  macroAiWind: 0.10,
};

const SKILL_KEYS = [
  { key: "mech", label: "Hands-On & Mechanical" },
  { key: "tech", label: "Tech, Computers & AI" },
  { key: "diag", label: "Troubleshooting & Math" },
  { key: "care", label: "Caregiving & People Trust" },
  { key: "ops",  label: "Driving, Gear & Logistics" },
  { key: "comm", label: "Team Lead & Client Talk" },
  { key: "safe", label: "Safety, Rules & Checks" },
  { key: "elec", label: "Electrical, Solar & Power" },
];

const DEFAULT_GREENHOUSE_BOARDS = [
  { slug: "anthropic", label: "Anthropic" },
  { slug: "spacex", label: "SpaceX" },
  { slug: "andurilindustries", label: "Anduril Industries" },
  { slug: "cloudflare", label: "Cloudflare" },
  { slug: "rivian", label: "Rivian" },
  { slug: "databricks", label: "Databricks" },
  { slug: "bayadahomehealthcare", label: "BAYADA Home Health Care" },
];

const DEFAULT_ASHBY_BOARDS = [
  { slug: "openai", label: "OpenAI" },
  { slug: "crusoe", label: "Crusoe Energy / AI Infra" },
  { slug: "perplexity", label: "Perplexity" },
  { slug: "cohere", label: "Cohere" },
];

const DEFAULT_LEVER_BOARDS = [
  { slug: "palantir", label: "Palantir" },
  { slug: "zoox", label: "Zoox" },
];

const OCCUPATIONS = [{"soc":"33-2022","title":"Public Lands, Park & Seasonal Trail/Camp Crew","sector":"Seasonal / Along the Way","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"WEEK_1","apprenticeship":false,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":22,"p10":38000,"p50":52000,"p75":68000,"openings":28500,"growth10yr":8.2,"tightness":1.66,"autoShare":0.04,"augmentShare":0.22,"phiPhys":0.98,"lambdaMoat":0.72,"credCost":250,"trainMonths":1,"paidTraining":true,"hardGate":"Clean record; optional Red Card / First Aid","skills":{"mech":55,"tech":20,"diag":40,"care":35,"ops":82,"comm":58,"safe":85,"elec":20},"topSkills":["Immediate Seasonal Hire","Free/Cheap Camp or Housing","Trail & Maintenance Ops","Overtime / Hazard Pay"],"bridgeCert":"USAJOBS / Parks Canada / Alpine Resort Intake (1\u20132 wks)","bridgeMonths":1,"macroSector":"PUBLIC_LANDS"},{"soc":"47-2231","title":"Utility Solar & Battery Crew Installer (Per Diem)","sector":"Energy / Traveling Crew","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"WEEK_1","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":26,"p10":44000,"p50":62000,"p75":79000,"openings":14200,"growth10yr":44.0,"tightness":1.78,"autoShare":0.05,"augmentShare":0.24,"phiPhys":0.96,"lambdaMoat":0.68,"credCost":180,"trainMonths":1,"paidTraining":true,"hardGate":"OSHA 10 / CSCS (EU) \u2014 often employer-paid","skills":{"mech":80,"tech":25,"diag":50,"care":10,"ops":78,"comm":40,"safe":86,"elec":70},"topSkills":["Tax-Free Travel Per Diem","Paid Day-1 OJT","Mechanical Racking","Grid Battery Boom"],"bridgeCert":"OSHA 10 + Helper Crew Start (1 wk)","bridgeMonths":1,"macroSector":"GRID_POWER"},{"soc":"49-9052","title":"Fiber-Optic Splicer & Broadband Field Helper","sector":"Infrastructure / Mobile","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"WEEK_1","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":27,"p10":45000,"p50":68000,"p75":88000,"openings":26400,"growth10yr":10.4,"tightness":1.64,"autoShare":0.08,"augmentShare":0.3,"phiPhys":0.93,"lambdaMoat":0.6,"credCost":400,"trainMonths":2,"paidTraining":true,"hardGate":"Clean Driver License","skills":{"mech":76,"tech":45,"diag":64,"care":15,"ops":76,"comm":45,"safe":80,"elec":74},"topSkills":["Rural Broadband Buildout","Company Truck / Per Diem","Fusion Splicing","Fast Step-Up to $38+/hr"],"bridgeCert":"Paid Ground-Hand -> FOA CFOT (3 wks)","bridgeMonths":1,"macroSector":"INFRA"},{"soc":"31-1120","title":"Overnight Caregiver, Respite & Home Mobility Aide","sector":"Care / Immediate Cash","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"WEEK_1","apprenticeship":false,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":21,"p10":36000,"p50":52000,"p75":68000,"openings":711000,"growth10yr":21.0,"tightness":1.8,"autoShare":0.05,"augmentShare":0.28,"phiPhys":0.92,"lambdaMoat":0.72,"credCost":150,"trainMonths":1,"paidTraining":true,"hardGate":"Background Check + CPR/First Aid","skills":{"mech":25,"tech":20,"diag":45,"care":96,"ops":50,"comm":80,"safe":84,"elec":10},"topSkills":["Hired in Days Anywhere","Live-In / Overnight Shifts","Zero AI Replacement","Private-Pay Upside"],"bridgeCert":"CPR + State/Provincial Care Registry (1\u20133 wks)","bridgeMonths":1,"macroSector":"HEALTHCARE"},{"soc":"53-7062","title":"Warehouse Night-Shift, Cold-Chain & Forklift Ops","sector":"Logistics / Bridge Cash","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"WEEK_1","apprenticeship":false,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":23,"p10":39000,"p50":51000,"p75":64000,"openings":412000,"growth10yr":6.4,"tightness":1.54,"autoShare":0.22,"augmentShare":0.34,"phiPhys":0.88,"lambdaMoat":0.48,"credCost":120,"trainMonths":1,"paidTraining":true,"hardGate":"1-Day Forklift / Reach-Truck Ticket","skills":{"mech":55,"tech":25,"diag":35,"care":10,"ops":92,"comm":35,"safe":82,"elec":15},"topSkills":["Low Public Interaction","Weekly Paycheck Fast","Night Differential","Every Highway Hub"],"bridgeCert":"1-Day OSHA / EU Forklift Card","bridgeMonths":1,"macroSector":"INFRA"},{"soc":"15-1244","title":"Data Center Critical Facilities & Rack Ops Tech","sector":"AI Infrastructure / Fast Entry","quadrant":"AI_FRONTIER","tier":"E1","startSpeed":"WEEK_1","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":32,"p10":54000,"p50":78000,"p75":98000,"openings":36800,"growth10yr":21.5,"tightness":1.78,"autoShare":0.16,"augmentShare":0.54,"phiPhys":0.78,"lambdaMoat":0.58,"credCost":600,"trainMonths":2,"paidTraining":true,"hardGate":"Background Check (Paid OJT)","skills":{"mech":62,"tech":58,"diag":66,"care":10,"ops":72,"comm":40,"safe":78,"elec":72},"topSkills":["Quiet Controlled Environment","No Degree Required","AI Server Boom","High Real Pay"],"bridgeCert":"CompTIA Server+ or Paid Entry Shift (2 mo)","bridgeMonths":2,"macroSector":"AI_CAPEX"},{"soc":"47-2061","title":"Storm Restoration, Disaster Cleanup & Site Prep Tech","sector":"Field Cash / Mobile","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"WEEK_1","apprenticeship":false,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":25,"p10":42000,"p50":58000,"p75":76000,"openings":158000,"growth10yr":7.8,"tightness":1.62,"autoShare":0.04,"augmentShare":0.2,"phiPhys":0.97,"lambdaMoat":0.62,"credCost":250,"trainMonths":1,"paidTraining":true,"hardGate":"Valid License + IICRC Water (often paid)","skills":{"mech":76,"tech":15,"diag":45,"care":20,"ops":82,"comm":50,"safe":84,"elec":30},"topSkills":["Rapid Surge Overtime","Hotel/Per Diem Included","Weather-Driven Demand","Zero AI Risk"],"bridgeCert":"IICRC WRT 3-Day Cert","bridgeMonths":1,"macroSector":"INFRA"},{"soc":"53-3032","title":"CDL-A / Class 1 / C+E Specialized & Hazmat Driver","sector":"Logistics / Mobile Living","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"MONTH_1_3","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":34,"p10":54000,"p50":78000,"p75":98000,"openings":248000,"growth10yr":5.2,"tightness":1.54,"autoShare":0.18,"augmentShare":0.36,"phiPhys":0.88,"lambdaMoat":0.84,"credCost":4200,"trainMonths":2,"paidTraining":true,"hardGate":"CDL-A / Class 1 (CA) / C+E (EU)","skills":{"mech":62,"tech":25,"diag":48,"care":10,"ops":96,"comm":42,"safe":92,"elec":20},"topSkills":["Solo Quiet Cab Work","Paid Carrier Schooling","Instant Relocation Anywhere","High Net-Keep"],"bridgeCert":"6-Week CDL-A / C+E + Hazmat","bridgeMonths":2,"macroSector":"INFRA"},{"soc":"49-9021","title":"Commercial HVAC, Heat-Pump & Chiller Tech","sector":"Skilled Trades / Fresh Start","quadrant":"MORAVEC_FORTRESS","tier":"E2","startSpeed":"MONTH_1_3","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":33,"p10":46000,"p50":69500,"p75":88000,"openings":46500,"growth10yr":10.2,"tightness":1.68,"autoShare":0.07,"augmentShare":0.34,"phiPhys":0.94,"lambdaMoat":0.8,"credCost":3600,"trainMonths":6,"paidTraining":true,"hardGate":"EPA 608 (US) / ODP (CA) / F-Gas (EU)","skills":{"mech":90,"tech":42,"diag":82,"care":15,"ops":65,"comm":50,"safe":82,"elec":84},"topSkills":["Data-Center & EU Heat-Pump Boom","Every City Needs Techs","Independent Service Van","AI-Proof"],"bridgeCert":"EPA 608 / F-Gas + Helper Start (3\u20136 mo)","bridgeMonths":4,"macroSector":"AI_CAPEX"},{"soc":"51-8031","title":"Water & Wastewater Plant Operator (Quiet Solo)","sector":"Municipal Utilities","quadrant":"MORAVEC_FORTRESS","tier":"E1","startSpeed":"MONTH_1_3","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":false,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":30,"p10":44000,"p50":64000,"p75":79000,"openings":14800,"growth10yr":4.5,"tightness":1.56,"autoShare":0.12,"augmentShare":0.4,"phiPhys":0.84,"lambdaMoat":0.9,"credCost":650,"trainMonths":3,"paidTraining":true,"hardGate":"Grade I Operator Exam (State/Prov)","skills":{"mech":72,"tech":45,"diag":70,"care":10,"ops":78,"comm":38,"safe":94,"elec":56},"topSkills":["Low Public Contact","Pension + Stable Hours","Massive Boomer Retirements","Small-Town Friendly"],"bridgeCert":"Sac State / OIT Water Course (3 mo)","bridgeMonths":3,"macroSector":"INFRA"},{"soc":"49-9044","title":"Traveling Millwright, Wind & Industrial Mechanic","sector":"Skilled Trades / Outage Travel","quadrant":"MORAVEC_FORTRESS","tier":"E2","startSpeed":"MONTH_1_3","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":36,"p10":50000,"p50":76000,"p75":96000,"openings":54200,"growth10yr":13.8,"tightness":1.72,"autoShare":0.06,"augmentShare":0.3,"phiPhys":0.96,"lambdaMoat":0.74,"credCost":1800,"trainMonths":6,"paidTraining":true,"hardGate":"OSHA 10 / GWO (EU Wind)","skills":{"mech":96,"tech":30,"diag":78,"care":10,"ops":80,"comm":38,"safe":88,"elec":60},"topSkills":["High-Pay 8\u201312 Wk Outages","Travel Per Diem Built In","Wind & Reshoring Boom","Take Months Off"],"bridgeCert":"UBC Millwright / GWO Basic Safety (3 mo)","bridgeMonths":3,"macroSector":"RESHORING"},{"soc":"49-3031","title":"Mobile Diesel, Marine & Backup Generator Tech","sector":"Skilled Trades / Mobile","quadrant":"MORAVEC_FORTRESS","tier":"E2","startSpeed":"MONTH_1_3","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":33,"p10":45000,"p50":68000,"p75":86000,"openings":29800,"growth10yr":6.4,"tightness":1.58,"autoShare":0.06,"augmentShare":0.32,"phiPhys":0.95,"lambdaMoat":0.7,"credCost":4500,"trainMonths":6,"paidTraining":true,"hardGate":"ASE / Red Seal / OEM Trainee","skills":{"mech":96,"tech":38,"diag":84,"care":10,"ops":76,"comm":42,"safe":78,"elec":72},"topSkills":["Data-Center Backup Gensets","Coastal Marine Hubs","Roadside Mobile Van","AI-Proof"],"bridgeCert":"Fleet Trainee + ASE T2/T6 (6 mo)","bridgeMonths":6,"macroSector":"GRID_POWER"},{"soc":"17-3024","title":"Robotics, EV Charger & Automation Field Tech","sector":"AI Infrastructure / Mobile","quadrant":"AI_FRONTIER","tier":"E2","startSpeed":"MONTH_1_3","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":38,"p10":56000,"p50":83000,"p75":104000,"openings":17600,"growth10yr":19.6,"tightness":1.66,"autoShare":0.12,"augmentShare":0.58,"phiPhys":0.86,"lambdaMoat":0.62,"credCost":4800,"trainMonths":6,"paidTraining":true,"hardGate":"Mechatronics / PLC Cert","skills":{"mech":86,"tech":68,"diag":80,"care":10,"ops":65,"comm":45,"safe":76,"elec":84},"topSkills":["Fast-Charger & Warehouse Robotics","Regional Travel Truck","High Growth in EU & US","No 4-Yr Degree"],"bridgeCert":"PMMI Mechatronics / PLC Bootcamp (6 mo)","bridgeMonths":6,"macroSector":"ROBOTICS"},{"soc":"47-2111","title":"Commercial & Data-Center Electrician (Apprentice)","sector":"Paid Apprenticeship","quadrant":"MORAVEC_FORTRESS","tier":"E3","startSpeed":"APPRENTICE","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":36,"p10":48000,"p50":75000,"p75":98000,"openings":84500,"growth10yr":11.8,"tightness":1.72,"autoShare":0.05,"augmentShare":0.28,"phiPhys":0.95,"lambdaMoat":0.92,"credCost":700,"trainMonths":18,"paidTraining":true,"hardGate":"Paid Union/Red Seal/Ausbildung Intake","skills":{"mech":85,"tech":35,"diag":75,"care":10,"ops":65,"comm":48,"safe":92,"elec":96},"topSkills":["Earn From Day 1","Zero Tuition Debt","Portable License (Red Seal / Journeyman)","AI Data-Center Surge"],"bridgeCert":"IBEW / Red Seal / Dual-Vocational Intake (2 mo)","bridgeMonths":2,"macroSector":"GRID_POWER"},{"soc":"49-9051","title":"High-Voltage Grid & Storm Lineman (Apprentice)","sector":"Paid Apprenticeship","quadrant":"MORAVEC_FORTRESS","tier":"E3","startSpeed":"APPRENTICE","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":45,"p10":60000,"p50":96000,"p75":122000,"openings":14200,"growth10yr":9.2,"tightness":1.76,"autoShare":0.04,"augmentShare":0.22,"phiPhys":0.98,"lambdaMoat":0.9,"credCost":1200,"trainMonths":18,"paidTraining":true,"hardGate":"CDL-A + Utility Apprentice Entry","skills":{"mech":90,"tech":25,"diag":68,"care":15,"ops":85,"comm":45,"safe":98,"elec":95},"topSkills":["Top Storm-Travel Pay","100% AI-Proof","Grid Modernization Boom","Earn While Learning"],"bridgeCert":"CDL-A + Groundman Book (3 mo)","bridgeMonths":3,"macroSector":"GRID_POWER"},{"soc":"47-2152","title":"Pipefitter, Cooling-Loop & Industrial Welder","sector":"Paid Apprenticeship","quadrant":"MORAVEC_FORTRESS","tier":"E2","startSpeed":"APPRENTICE","apprenticeship":true,"noDegree":true,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":35,"p10":48000,"p50":73000,"p75":95000,"openings":46200,"growth10yr":7.2,"tightness":1.62,"autoShare":0.06,"augmentShare":0.24,"phiPhys":0.96,"lambdaMoat":0.84,"credCost":2800,"trainMonths":8,"paidTraining":true,"hardGate":"AWS / CWB / EN ISO Weld Test","skills":{"mech":94,"tech":22,"diag":70,"care":10,"ops":78,"comm":40,"safe":90,"elec":35},"topSkills":["Liquid-Cooled AI Clusters","Travel Per Diem","Paid UA Apprenticeship","Strong in US, CA & EU"],"bridgeCert":"UA Apprentice / 6G Pipe Weld Cert (5 mo)","bridgeMonths":5,"macroSector":"AI_CAPEX"},{"soc":"29-1141","title":"Registered Nurse (Travel / Compact / Cross-Border)","sector":"Clinical / High Mobility","quadrant":"MORAVEC_FORTRESS","tier":"E3","startSpeed":"APPRENTICE","apprenticeship":false,"noDegree":false,"remoteEligible":false,"alongTheWay":true,"housingPerDiem":true,"regions":["US","CA","EU"],"hourlyUsd":45,"p10":68000,"p50":93600,"p75":116000,"openings":194500,"growth10yr":6.4,"tightness":1.84,"autoShare":0.08,"augmentShare":0.44,"phiPhys":0.88,"lambdaMoat":0.96,"credCost":15000,"trainMonths":24,"paidTraining":false,"hardGate":"ADN/BSN + NCLEX / EU RN Registration","skills":{"mech":35,"tech":42,"diag":78,"care":98,"ops":62,"comm":84,"safe":94,"elec":20},"topSkills":["13-Week Tax-Free Housing Stipends","Every County Hiring","Statutory License Moat","AI-Proof"],"bridgeCert":"2-Yr Community College ADN + NCLEX","bridgeMonths":24,"macroSector":"HEALTHCARE"},{"soc":"15-1299","title":"AI Workflow & Automation Builder (No-Degree)","sector":"Remote / AI Frontier","quadrant":"AI_FRONTIER","tier":"E2","startSpeed":"REMOTE_AI","apprenticeship":false,"noDegree":true,"remoteEligible":true,"alongTheWay":true,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":46,"p10":62000,"p50":98000,"p75":128000,"openings":28400,"growth10yr":25.5,"tightness":1.56,"autoShare":0.3,"augmentShare":0.9,"phiPhys":0.05,"lambdaMoat":0.45,"credCost":1200,"trainMonths":4,"paidTraining":false,"hardGate":"3 Deployed Live Portfolio Workflows","skills":{"mech":5,"tech":82,"diag":78,"care":15,"ops":55,"comm":72,"safe":40,"elec":10},"topSkills":["Work From Van w/ Starlink","No Degree Gate","API & Agent Orchestration","High Remote Demand"],"bridgeCert":"Build 3 Live Business Automation Flows (4 mo)","bridgeMonths":4,"macroSector":"AI_CAPEX"},{"soc":"15-1212","title":"Cybersecurity & AI Red-Team Analyst (Remote)","sector":"Remote / AI Frontier","quadrant":"AI_FRONTIER","tier":"E3","startSpeed":"REMOTE_AI","apprenticeship":false,"noDegree":true,"remoteEligible":true,"alongTheWay":true,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":62,"p10":84000,"p50":138000,"p75":178000,"openings":19200,"growth10yr":33.0,"tightness":1.82,"autoShare":0.2,"augmentShare":0.85,"phiPhys":0.1,"lambdaMoat":0.78,"credCost":3200,"trainMonths":9,"paidTraining":false,"hardGate":"Security+ / OSCP / Verified Portfolio","skills":{"mech":10,"tech":90,"diag":88,"care":10,"ops":45,"comm":62,"safe":85,"elec":25},"topSkills":["Top Remote Pay","Zero Degree Requirement","Solo Deep-Focus Work","AI Attack Surface Boom"],"bridgeCert":"CompTIA Security+ -> Blue/Red Team Labs (8 mo)","bridgeMonths":8,"macroSector":"CYBER_AI"},{"soc":"13-1051","title":"Remote Commercial Construction & MEP Estimator","sector":"Remote / AI-Augmented","quadrant":"AI_AUGMENTED","tier":"E2","startSpeed":"REMOTE_AI","apprenticeship":false,"noDegree":true,"remoteEligible":true,"alongTheWay":true,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":41,"p10":56000,"p50":86000,"p75":112000,"openings":21400,"growth10yr":8.0,"tightness":1.56,"autoShare":0.28,"augmentShare":0.84,"phiPhys":0.36,"lambdaMoat":0.72,"credCost":2200,"trainMonths":5,"paidTraining":false,"hardGate":"Trade Background or Blueprint Cert","skills":{"mech":58,"tech":66,"diag":84,"care":10,"ops":70,"comm":70,"safe":70,"elec":45},"topSkills":["Great Bridge Out of Heavy Labor","Remote Takeoff Software","Data-Center Bidding","High Accountability"],"bridgeCert":"Bluebeam + AI Quantity Takeoff Cert (5 mo)","bridgeMonths":5,"macroSector":"AI_CAPEX"},{"soc":"15-1221","title":"AI / ML Systems & Inference Engineer","sector":"Remote / AI Frontier","quadrant":"AI_FRONTIER","tier":"E4","startSpeed":"REMOTE_AI","apprenticeship":false,"noDegree":false,"remoteEligible":true,"alongTheWay":false,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":78,"p10":98000,"p50":168000,"p75":218000,"openings":18500,"growth10yr":26.0,"tightness":1.65,"autoShare":0.24,"augmentShare":0.88,"phiPhys":0.08,"lambdaMoat":0.72,"credCost":42000,"trainMonths":36,"paidTraining":false,"hardGate":"Prod Systems Portfolio / CS Degree","skills":{"mech":10,"tech":95,"diag":92,"care":10,"ops":35,"comm":58,"safe":45,"elec":25},"topSkills":["PyTorch / CUDA","Distributed Serving","Top Compensation","US / Toronto / London / Munich"],"bridgeCert":"Prod ML Systems Portfolio (9 mo)","bridgeMonths":9,"macroSector":"AI_CAPEX"},{"soc":"13-1081","title":"Remote Freight Dispatch & Fleet Logistics Planner","sector":"Remote / AI-Augmented","quadrant":"AI_AUGMENTED","tier":"E2","startSpeed":"REMOTE_AI","apprenticeship":false,"noDegree":true,"remoteEligible":true,"alongTheWay":true,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":34,"p10":48000,"p50":74000,"p75":96000,"openings":28200,"growth10yr":16.5,"tightness":1.52,"autoShare":0.34,"augmentShare":0.84,"phiPhys":0.22,"lambdaMoat":0.56,"credCost":1500,"trainMonths":4,"paidTraining":true,"hardGate":"TMS / Dispatch Training","skills":{"mech":25,"tech":64,"diag":78,"care":10,"ops":94,"comm":70,"safe":68,"elec":10},"topSkills":["Work Remotely From Anywhere","Fast Pivot From Driving/Ops","Exception Problem Solving","High Demand"],"bridgeCert":"Freight Dispatch + SQL/TMS Cert (3 mo)","bridgeMonths":3,"macroSector":"RESHORING"},{"soc":"43-9021","title":"Routine Data Entry & Forms Keyer (Avoid)","sector":"High AI Risk","quadrant":"COMPRESSION_ZONE","tier":"E1","startSpeed":"WEEK_1","apprenticeship":false,"noDegree":true,"remoteEligible":true,"alongTheWay":false,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":18,"p10":31000,"p50":40500,"p75":48000,"openings":12400,"growth10yr":-25.0,"tightness":0.66,"autoShare":0.88,"augmentShare":0.22,"phiPhys":0.04,"lambdaMoat":0.14,"credCost":0,"trainMonths":1,"paidTraining":true,"hardGate":"None (Shrinking Fast)","skills":{"mech":5,"tech":35,"diag":30,"care":10,"ops":40,"comm":30,"safe":25,"elec":5},"topSkills":["High Automation Risk","Pivot Instead -> Data Center Ops or AI Workflow"],"bridgeCert":"Pivot Out: Data Center Ops (2 mo)","bridgeMonths":2,"macroSector":"ADMIN"},{"soc":"43-4051","title":"Scripted Tier-1 Call Center Rep (Avoid)","sector":"High AI Risk","quadrant":"COMPRESSION_ZONE","tier":"E1","startSpeed":"WEEK_1","apprenticeship":false,"noDegree":true,"remoteEligible":true,"alongTheWay":false,"housingPerDiem":false,"regions":["US","CA","EU"],"hourlyUsd":19,"p10":32000,"p50":42000,"p75":50000,"openings":295000,"growth10yr":-8.5,"tightness":0.74,"autoShare":0.78,"augmentShare":0.36,"phiPhys":0.05,"lambdaMoat":0.18,"credCost":0,"trainMonths":1,"paidTraining":true,"hardGate":"None (Voice-AI Compression)","skills":{"mech":5,"tech":38,"diag":36,"care":45,"ops":35,"comm":68,"safe":25,"elec":5},"topSkills":["Voice-AI Replacing Tier-1","Pivot Instead -> Freight Dispatch or Caregiver"],"bridgeCert":"Pivot Out: Freight Dispatch / AI Workflow (3 mo)","bridgeMonths":3,"macroSector":"ADMIN"}];
const CORRIDORS = [{"id":"SFO","name":"San Jose-Silicon Valley, CA","country":"US","region":"USA","zone":"West","subregion":"Santa Clara County, CA","lat":37.338,"lon":-121.886,"rpp":118.4,"nomadBurnMo":1540,"rent1brMo":2950,"vacancyRate":4.5,"lqAi":3.15,"lqTrade":1.08,"qwiAccel":9.8,"liveOpenings":7840,"safetyScore":68,"overnightScore":58,"connectivity":99,"macroBoost":97,"season":"Year-Round","channel":"AI_TECH","topHiring":["ML Systems","AI Security","Robotics Field Tech","Data Center Ops"]},{"id":"LAX","name":"Los Angeles-Inland Empire, CA","country":"US","region":"USA","zone":"West","subregion":"LA / San Bernardino, CA","lat":34.052,"lon":-118.244,"rpp":114.2,"nomadBurnMo":1480,"rent1brMo":2350,"vacancyRate":4.3,"lqAi":1.62,"lqTrade":1.44,"qwiAccel":6.4,"liveOpenings":9640,"safetyScore":56,"overnightScore":64,"connectivity":98,"macroBoost":87,"season":"Year-Round","channel":"DUAL","topHiring":["Port CDL-A / Hazmat","Warehouse Night-Shift","Commercial HVAC","Aerospace Tech"]},{"id":"SAN","name":"San Diego-North County, CA","country":"US","region":"USA","zone":"West","subregion":"San Diego County, CA","lat":32.716,"lon":-117.161,"rpp":113.6,"nomadBurnMo":1440,"rent1brMo":2480,"vacancyRate":4.4,"lqAi":1.84,"lqTrade":1.38,"qwiAccel":7.1,"liveOpenings":4680,"safetyScore":73,"overnightScore":68,"connectivity":97,"macroBoost":88,"season":"Year-Round","channel":"DUAL","topHiring":["Naval/Marine Diesel","Biotech Facilities","Solar/BESS","Travel RN"]},{"id":"SAC","name":"Sacramento-Folsom, CA","country":"US","region":"USA","zone":"West","subregion":"Sacramento/Placer, CA","lat":38.582,"lon":-121.494,"rpp":106.4,"nomadBurnMo":1260,"rent1brMo":1820,"vacancyRate":4.6,"lqAi":1.32,"lqTrade":1.58,"qwiAccel":8.2,"liveOpenings":3420,"safetyScore":63,"overnightScore":80,"connectivity":95,"macroBoost":86,"season":"Mar\u2013Nov Prime","channel":"AI_PROOF","topHiring":["Wildland Fire / CalFire","Grid Lineman","Solar/BESS","State Trades"]},{"id":"FAT","name":"Fresno-Central Valley, CA","country":"US","region":"USA","zone":"West","subregion":"Fresno/Kern County, CA","lat":36.738,"lon":-119.787,"rpp":98.6,"nomadBurnMo":1120,"rent1brMo":1380,"vacancyRate":4.8,"lqAi":0.82,"lqTrade":1.86,"qwiAccel":7.6,"liveOpenings":2640,"safetyScore":55,"overnightScore":86,"connectivity":91,"macroBoost":82,"season":"Oct\u2013May Prime","channel":"AI_PROOF","topHiring":["Utility Solar/BESS","Ag/Cold-Chain CDL","Heavy Diesel","NPS Sierra Seasonal"]},{"id":"RDD","name":"Redding-Shasta Corridor, CA","country":"US","region":"USA","zone":"West","subregion":"Shasta County, CA","lat":40.587,"lon":-122.392,"rpp":99.4,"nomadBurnMo":1100,"rent1brMo":1290,"vacancyRate":4.7,"lqAi":0.74,"lqTrade":1.82,"qwiAccel":6.8,"liveOpenings":1180,"safetyScore":62,"overnightScore":95,"connectivity":86,"macroBoost":79,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Wildland Fire / USFS","High-Voltage Lineman","Heavy Diesel","Travel RN"]},{"id":"SEA","name":"Seattle-Tacoma-Bellevue, WA","country":"US","region":"USA","zone":"West","subregion":"King/Pierce County, WA","lat":47.606,"lon":-122.332,"rpp":112.6,"nomadBurnMo":1390,"rent1brMo":2140,"vacancyRate":4.4,"lqAi":2.48,"lqTrade":1.36,"qwiAccel":8.4,"liveOpenings":5980,"safetyScore":62,"overnightScore":76,"connectivity":97,"macroBoost":93,"season":"May\u2013Oct Prime","channel":"AI_TECH","topHiring":["ML Systems","AI Security","Marine/Aerospace Tech","Warehouse Ops"]},{"id":"GEG","name":"Spokane-Coeur d'Alene, WA/ID","country":"US","region":"USA","zone":"West","subregion":"Spokane/Kootenai, WA-ID","lat":47.659,"lon":-117.426,"rpp":99.2,"nomadBurnMo":1090,"rent1brMo":1340,"vacancyRate":4.7,"lqAi":1.08,"lqTrade":1.68,"qwiAccel":8.1,"liveOpenings":1960,"safetyScore":68,"overnightScore":93,"connectivity":92,"macroBoost":83,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Commercial Electrician","Wildland Fire","HVAC Tech","Travel RN"]},{"id":"PSC","name":"Tri-Cities / Quincy Data Hub, WA","country":"US","region":"USA","zone":"West","subregion":"Benton/Grant County, WA","lat":46.239,"lon":-119.101,"rpp":98.4,"nomadBurnMo":1060,"rent1brMo":1360,"vacancyRate":5.1,"lqAi":1.34,"lqTrade":1.94,"qwiAccel":11.6,"liveOpenings":1780,"safetyScore":74,"overnightScore":92,"connectivity":90,"macroBoost":94,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Hydro Data Center Ops","Pipefitter/Welder","Industrial Millwright","Grid Lineman"]},{"id":"BLI","name":"Bellingham-Puget North, WA","country":"US","region":"USA","zone":"West","subregion":"Whatcom County, WA","lat":48.752,"lon":-122.479,"rpp":105.8,"nomadBurnMo":1210,"rent1brMo":1640,"vacancyRate":4.5,"lqAi":0.96,"lqTrade":1.66,"qwiAccel":6.8,"liveOpenings":1140,"safetyScore":76,"overnightScore":88,"connectivity":91,"macroBoost":80,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Marine Diesel Tech","Refinery Millwright","Overnight Caregiver","USFS Seasonal"]},{"id":"PDX","name":"Portland-Hillsboro, OR","country":"US","region":"USA","zone":"West","subregion":"Multnomah/Washington, OR","lat":45.515,"lon":-122.678,"rpp":106.8,"nomadBurnMo":1240,"rent1brMo":1680,"vacancyRate":4.5,"lqAi":1.82,"lqTrade":1.54,"qwiAccel":7.4,"liveOpenings":3240,"safetyScore":64,"overnightScore":86,"connectivity":94,"macroBoost":88,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Chip Fab Controls","Data Center Ops","Commercial Electrician","Travel RN"]},{"id":"DLS","name":"The Dalles-Boardman Data Belt, OR","country":"US","region":"USA","zone":"West","subregion":"Wasco/Morrow County, OR","lat":45.595,"lon":-121.179,"rpp":98.2,"nomadBurnMo":1040,"rent1brMo":1280,"vacancyRate":5.2,"lqAi":1.28,"lqTrade":1.92,"qwiAccel":12.4,"liveOpenings":1260,"safetyScore":72,"overnightScore":95,"connectivity":88,"macroBoost":95,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Hyperscale Data Center Ops","High-Voltage Electrician","Wind Turbine Tech","CDL-A"]},{"id":"BDN","name":"Bend-Prineville Tech & Trail, OR","country":"US","region":"USA","zone":"West","subregion":"Deschutes/Crook County, OR","lat":44.058,"lon":-121.315,"rpp":104.2,"nomadBurnMo":1180,"rent1brMo":1780,"vacancyRate":4.8,"lqAi":1.36,"lqTrade":1.76,"qwiAccel":9.2,"liveOpenings":1480,"safetyScore":82,"overnightScore":97,"connectivity":90,"macroBoost":91,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Prineville Data Center Ops","USFS Wildland Fire","Commercial HVAC","Fiber Splicer"]},{"id":"EUG","name":"Eugene-Willamette, OR","country":"US","region":"USA","zone":"West","subregion":"Lane County, OR","lat":44.052,"lon":-123.087,"rpp":102.4,"nomadBurnMo":1140,"rent1brMo":1480,"vacancyRate":4.5,"lqAi":1.02,"lqTrade":1.62,"qwiAccel":6.5,"liveOpenings":1340,"safetyScore":68,"overnightScore":90,"connectivity":91,"macroBoost":79,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Timber/Industrial Millwright","Overnight Caregiver","Electrician","Travel RN"]},{"id":"MFR","name":"Medford-Rogue Valley, OR","country":"US","region":"USA","zone":"West","subregion":"Jackson County, OR","lat":42.327,"lon":-122.876,"rpp":100.8,"nomadBurnMo":1110,"rent1brMo":1360,"vacancyRate":4.6,"lqAi":0.82,"lqTrade":1.74,"qwiAccel":6.9,"liveOpenings":1120,"safetyScore":70,"overnightScore":94,"connectivity":88,"macroBoost":78,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Wildland Fire Crew","Heavy Diesel","Travel RN","Solar Installer"]},{"id":"ANC","name":"Anchorage-Mat-Su, AK","country":"US","region":"USA","zone":"AK_HI","subregion":"Anchorage Borough, AK","lat":61.218,"lon":-149.9,"rpp":104.0,"nomadBurnMo":1320,"rent1brMo":1460,"vacancyRate":5.4,"lqAi":0.92,"lqTrade":1.96,"qwiAccel":8.4,"liveOpenings":1860,"safetyScore":64,"overnightScore":97,"connectivity":87,"macroBoost":86,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Aviation A&P / Cargo","Marine & Heavy Diesel","Seasonal Park/Lodge","Grid Lineman"]},{"id":"FAI","name":"Fairbanks-Interior, AK","country":"US","region":"USA","zone":"AK_HI","subregion":"Fairbanks North Star, AK","lat":64.838,"lon":-147.716,"rpp":103.2,"nomadBurnMo":1280,"rent1brMo":1340,"vacancyRate":5.6,"lqAi":0.78,"lqTrade":2.04,"qwiAccel":8.9,"liveOpenings":980,"safetyScore":68,"overnightScore":98,"connectivity":82,"macroBoost":84,"season":"May\u2013Aug Prime","channel":"AI_PROOF","topHiring":["Pipeline/Mining Millwright","Wildland Fire","Heavy Diesel","Denali Seasonal"]},{"id":"JNU","name":"Juneau-Southeast Coastal, AK","country":"US","region":"USA","zone":"AK_HI","subregion":"Juneau Borough, AK","lat":58.302,"lon":-134.42,"rpp":105.6,"nomadBurnMo":1360,"rent1brMo":1520,"vacancyRate":5.5,"lqAi":0.72,"lqTrade":1.88,"qwiAccel":7.2,"liveOpenings":840,"safetyScore":78,"overnightScore":92,"connectivity":84,"macroBoost":80,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Marine Diesel / Ferry","Seasonal Tourism/NPS","Electrician","Travel RN"]},{"id":"HNL","name":"Honolulu-Oahu, HI","country":"US","region":"USA","zone":"AK_HI","subregion":"Honolulu County, HI","lat":21.307,"lon":-157.858,"rpp":109.8,"nomadBurnMo":1580,"rent1brMo":2180,"vacancyRate":4.8,"lqAi":1.12,"lqTrade":1.62,"qwiAccel":6.1,"liveOpenings":2640,"safetyScore":79,"overnightScore":48,"connectivity":96,"macroBoost":82,"season":"Year-Round","channel":"AI_PROOF","topHiring":["Naval Shipyard Welder","Solar/Battery Microgrid","Commercial HVAC","Travel RN"]},{"id":"KOA","name":"Kailua-Kona / Big Island, HI","country":"US","region":"USA","zone":"AK_HI","subregion":"Hawaii County, HI","lat":19.64,"lon":-155.997,"rpp":108.2,"nomadBurnMo":1490,"rent1brMo":1920,"vacancyRate":4.9,"lqAi":0.78,"lqTrade":1.74,"qwiAccel":6.4,"liveOpenings":1120,"safetyScore":76,"overnightScore":68,"connectivity":90,"macroBoost":79,"season":"Year-Round","channel":"AI_PROOF","topHiring":["Solar PV & Microgrid","NPS Volcanoes Seasonal","Marine Diesel","Hospitality/Maintenance"]},{"id":"SBA","name":"Santa Barbara-Ventura, CA","country":"US","region":"USA","zone":"West","subregion":"Santa Barbara/Ventura, CA","lat":34.421,"lon":-119.698,"rpp":112.8,"nomadBurnMo":1440,"rent1brMo":2560,"vacancyRate":4.4,"lqAi":1.38,"lqTrade":1.42,"qwiAccel":6.2,"liveOpenings":1940,"safetyScore":76,"overnightScore":72,"connectivity":95,"macroBoost":84,"season":"Year-Round","channel":"AI_PROOF","topHiring":["Vandenberg Launch Tech","Marine Diesel","Solar/HVAC","Travel RN"]},{"id":"PHX","name":"Phoenix-Mesa-Chandler, AZ","country":"US","region":"USA","zone":"Mountain","subregion":"Maricopa County, AZ","lat":33.448,"lon":-112.074,"rpp":102.4,"nomadBurnMo":1160,"rent1brMo":1520,"vacancyRate":4.9,"lqAi":1.64,"lqTrade":1.62,"qwiAccel":11.6,"liveOpenings":5120,"safetyScore":64,"overnightScore":88,"connectivity":95,"macroBoost":96,"season":"Oct\u2013Apr Prime","channel":"DUAL","topHiring":["Chip Fab Electricians","Data Center Ops","Solar/BESS","Commercial HVAC"]},{"id":"TUS","name":"Tucson-Quartzsite Hub, AZ","country":"US","region":"USA","zone":"Mountain","subregion":"Pima/La Paz County, AZ","lat":32.223,"lon":-110.975,"rpp":97.2,"nomadBurnMo":960,"rent1brMo":1220,"vacancyRate":4.5,"lqAi":1.22,"lqTrade":1.64,"qwiAccel":7.9,"liveOpenings":1980,"safetyScore":66,"overnightScore":98,"connectivity":89,"macroBoost":83,"season":"Nov\u2013Mar Prime","channel":"AI_PROOF","topHiring":["Defense A&P Mechanic","Utility Solar/BESS","Mobile Diesel","Overnight Caregiver"]},{"id":"FLG","name":"Flagstaff-Northern AZ","country":"US","region":"USA","zone":"Mountain","subregion":"Coconino County, AZ","lat":35.198,"lon":-111.651,"rpp":98.6,"nomadBurnMo":1040,"rent1brMo":1580,"vacancyRate":4.8,"lqAi":0.86,"lqTrade":1.84,"qwiAccel":7.6,"liveOpenings":1040,"safetyScore":74,"overnightScore":98,"connectivity":86,"macroBoost":79,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Wildland Fire / USFS","Grand Canyon Seasonal","Fiber Splicer","Travel RN"]},{"id":"YUM","name":"Yuma-Imperial Winter Sun, AZ","country":"US","region":"USA","zone":"Mountain","subregion":"Yuma County, AZ","lat":32.693,"lon":-114.628,"rpp":93.8,"nomadBurnMo":920,"rent1brMo":1080,"vacancyRate":4.9,"lqAi":0.68,"lqTrade":1.88,"qwiAccel":7.2,"liveOpenings":1120,"safetyScore":69,"overnightScore":98,"connectivity":87,"macroBoost":80,"season":"Nov\u2013Mar Prime","channel":"AI_PROOF","topHiring":["Winter Ag / Cold-Chain CDL","Utility Solar Crew","Heavy Diesel","Border/Federal Trades"]},{"id":"LAS","name":"Las Vegas-Henderson, NV","country":"US","region":"USA","zone":"Mountain","subregion":"Clark County, NV","lat":36.17,"lon":-115.14,"rpp":100.8,"nomadBurnMo":1120,"rent1brMo":1480,"vacancyRate":4.8,"lqAi":1.26,"lqTrade":1.68,"qwiAccel":9.4,"liveOpenings":4860,"safetyScore":60,"overnightScore":86,"connectivity":95,"macroBoost":89,"season":"Oct\u2013Apr Prime","channel":"AI_PROOF","topHiring":["Commercial HVAC Chillers","Utility Solar/BESS","Data Center Ops","Warehouse Night-Shift"]},{"id":"RNO","name":"Reno-Tahoe-Sparks, NV","country":"US","region":"USA","zone":"Mountain","subregion":"Washoe/Storey County, NV","lat":39.53,"lon":-119.814,"rpp":101.4,"nomadBurnMo":1140,"rent1brMo":1520,"vacancyRate":5.1,"lqAi":1.48,"lqTrade":1.86,"qwiAccel":13.6,"liveOpenings":2340,"safetyScore":71,"overnightScore":96,"connectivity":92,"macroBoost":94,"season":"Apr\u2013Nov Prime","channel":"DUAL","topHiring":["Gigafactory Millwright","Data Center Ops","Solar/BESS","CDL-A Hazmat"]},{"id":"EKO","name":"Elko-I-80 Mining Corridor, NV","country":"US","region":"USA","zone":"Mountain","subregion":"Elko County, NV","lat":40.832,"lon":-115.763,"rpp":94.6,"nomadBurnMo":980,"rent1brMo":1180,"vacancyRate":5.5,"lqAi":0.62,"lqTrade":2.18,"qwiAccel":9.8,"liveOpenings":940,"safetyScore":74,"overnightScore":98,"connectivity":82,"macroBoost":86,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Heavy Mining Diesel","Industrial Electrician","Millwright/Welder","CDL-A Fuel/Haul"]},{"id":"SLC","name":"Salt Lake City-Silicon Slopes, UT","country":"US","region":"USA","zone":"Mountain","subregion":"Salt Lake/Utah County, UT","lat":40.761,"lon":-111.891,"rpp":99.4,"nomadBurnMo":1100,"rent1brMo":1460,"vacancyRate":4.8,"lqAi":1.68,"lqTrade":1.64,"qwiAccel":10.8,"liveOpenings":3120,"safetyScore":76,"overnightScore":94,"connectivity":95,"macroBoost":90,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Data Center Ops","Commercial Electrician","AI Workflow","Warehouse Ops"]},{"id":"SGU","name":"St. George-Zion Corridor, UT","country":"US","region":"USA","zone":"Mountain","subregion":"Washington County, UT","lat":37.097,"lon":-113.568,"rpp":97.2,"nomadBurnMo":1020,"rent1brMo":1440,"vacancyRate":4.9,"lqAi":0.92,"lqTrade":1.78,"qwiAccel":10.2,"liveOpenings":1260,"safetyScore":84,"overnightScore":98,"connectivity":90,"macroBoost":84,"season":"Oct\u2013May Prime","channel":"AI_PROOF","topHiring":["NPS Zion Seasonal","Commercial HVAC","Fiber Splicer","Solar Installer"]},{"id":"OGD","name":"Ogden-Hill Defense Belt, UT","country":"US","region":"USA","zone":"Mountain","subregion":"Weber/Davis County, UT","lat":41.223,"lon":-111.974,"rpp":96.8,"nomadBurnMo":1030,"rent1brMo":1320,"vacancyRate":4.8,"lqAi":1.34,"lqTrade":1.76,"qwiAccel":9.2,"liveOpenings":1680,"safetyScore":77,"overnightScore":92,"connectivity":93,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Aerospace A&P Tech","Industrial Millwright","Cybersecurity","CDL-A"]},{"id":"BOI","name":"Boise-Meridian, ID","country":"US","region":"USA","zone":"Mountain","subregion":"Ada/Canyon County, ID","lat":43.615,"lon":-116.202,"rpp":97.4,"nomadBurnMo":1060,"rent1brMo":1420,"vacancyRate":4.9,"lqAi":1.42,"lqTrade":1.74,"qwiAccel":11.4,"liveOpenings":2040,"safetyScore":83,"overnightScore":95,"connectivity":92,"macroBoost":89,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Semiconductor Pipefitter","Wildland Fire","Commercial Electrician","HVAC Controls"]},{"id":"IDA","name":"Idaho Falls-INL Energy Hub, ID","country":"US","region":"USA","zone":"Mountain","subregion":"Bonneville County, ID","lat":43.492,"lon":-112.034,"rpp":93.8,"nomadBurnMo":980,"rent1brMo":1180,"vacancyRate":5.0,"lqAi":1.28,"lqTrade":1.82,"qwiAccel":9.6,"liveOpenings":1240,"safetyScore":84,"overnightScore":96,"connectivity":89,"macroBoost":88,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Nuclear/Grid Trades","Instrumentation Tech","Yellowstone Seasonal","CDL-A"]},{"id":"BZN","name":"Bozeman-Yellowstone, MT","country":"US","region":"USA","zone":"Mountain","subregion":"Gallatin County, MT","lat":45.677,"lon":-111.043,"rpp":98.6,"nomadBurnMo":1090,"rent1brMo":1920,"vacancyRate":5.2,"lqAi":1.06,"lqTrade":1.88,"qwiAccel":8.8,"liveOpenings":1280,"safetyScore":85,"overnightScore":97,"connectivity":85,"macroBoost":80,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["NPS/USFS Seasonal","Commercial Electrician","Heavy Diesel","Travel RN"]},{"id":"BIL","name":"Billings-Eastern Plains, MT","country":"US","region":"USA","zone":"Mountain","subregion":"Yellowstone County, MT","lat":45.783,"lon":-108.501,"rpp":94.2,"nomadBurnMo":990,"rent1brMo":1140,"vacancyRate":5.1,"lqAi":0.78,"lqTrade":1.86,"qwiAccel":8.2,"liveOpenings":1320,"safetyScore":70,"overnightScore":94,"connectivity":88,"macroBoost":82,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Refinery Pipefitter","Heavy Diesel","CDL-A Freight","Travel RN"]},{"id":"MSO","name":"Missoula-Glacier Corridor, MT","country":"US","region":"USA","zone":"Mountain","subregion":"Missoula/Flathead, MT","lat":46.872,"lon":-113.994,"rpp":97.8,"nomadBurnMo":1050,"rent1brMo":1520,"vacancyRate":5.0,"lqAi":0.88,"lqTrade":1.82,"qwiAccel":7.8,"liveOpenings":1180,"safetyScore":79,"overnightScore":97,"connectivity":86,"macroBoost":78,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["USFS Wildland Fire","Glacier Park Seasonal","Commercial HVAC","Overnight Caregiver"]},{"id":"CYS","name":"Cheyenne-I-80 Data & Wind, WY","country":"US","region":"USA","zone":"Mountain","subregion":"Laramie County, WY","lat":41.14,"lon":-104.82,"rpp":94.4,"nomadBurnMo":980,"rent1brMo":1160,"vacancyRate":5.4,"lqAi":1.32,"lqTrade":1.94,"qwiAccel":11.2,"liveOpenings":1340,"safetyScore":78,"overnightScore":96,"connectivity":89,"macroBoost":93,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["AI Data Center Ops","Wind Turbine Millwright","High-Voltage Lineman","CDL-A"]},{"id":"CPR","name":"Casper-Gillette Energy, WY","country":"US","region":"USA","zone":"Mountain","subregion":"Natrona/Campbell, WY","lat":42.85,"lon":-106.325,"rpp":92.8,"nomadBurnMo":950,"rent1brMo":1080,"vacancyRate":5.5,"lqAi":0.68,"lqTrade":2.12,"qwiAccel":8.8,"liveOpenings":1080,"safetyScore":76,"overnightScore":97,"connectivity":84,"macroBoost":84,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Heavy Diesel/Turbine","Grid Lineman","Industrial Welder","CDL-A Hazmat"]},{"id":"DEN","name":"Denver-Aurora-Front Range, CO","country":"US","region":"USA","zone":"Mountain","subregion":"Denver/Adams County, CO","lat":39.739,"lon":-104.99,"rpp":103.6,"nomadBurnMo":1200,"rent1brMo":1740,"vacancyRate":4.5,"lqAi":1.74,"lqTrade":1.48,"qwiAccel":7.8,"liveOpenings":3720,"safetyScore":67,"overnightScore":86,"connectivity":95,"macroBoost":85,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["AI Security","High-Voltage Lineman","Solar/BESS","Travel RN"]},{"id":"COS","name":"Colorado Springs-Pueblo, CO","country":"US","region":"USA","zone":"Mountain","subregion":"El Paso/Pueblo County, CO","lat":38.834,"lon":-104.821,"rpp":100.2,"nomadBurnMo":1100,"rent1brMo":1480,"vacancyRate":4.7,"lqAi":1.58,"lqTrade":1.62,"qwiAccel":8.4,"liveOpenings":2420,"safetyScore":70,"overnightScore":90,"connectivity":94,"macroBoost":87,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Defense Cybersecurity","Solar/Steel Millwright","Commercial HVAC","Fiber Splicer"]},{"id":"GJT","name":"Grand Junction-Western Slope, CO","country":"US","region":"USA","zone":"Mountain","subregion":"Mesa County, CO","lat":39.064,"lon":-108.551,"rpp":96.4,"nomadBurnMo":1010,"rent1brMo":1260,"vacancyRate":4.9,"lqAi":0.78,"lqTrade":1.78,"qwiAccel":7.6,"liveOpenings":1120,"safetyScore":74,"overnightScore":98,"connectivity":87,"macroBoost":80,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["BLM/USFS Wildland","Heavy Diesel","Solar Installer","Travel RN"]},{"id":"ABQ","name":"Albuquerque-Santa Fe, NM","country":"US","region":"USA","zone":"Mountain","subregion":"Bernalillo/Sandoval, NM","lat":35.084,"lon":-106.65,"rpp":93.2,"nomadBurnMo":990,"rent1brMo":1240,"vacancyRate":4.8,"lqAi":1.46,"lqTrade":1.62,"qwiAccel":8.8,"liveOpenings":1960,"safetyScore":58,"overnightScore":94,"connectivity":91,"macroBoost":86,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["Los Lunas Data Center Ops","Solar/BESS","Wildland Fire","Chip Fab Trades"]},{"id":"CMH","name":"Columbus-New Albany, OH","country":"US","region":"USA","zone":"Midwest","subregion":"Franklin/Licking County, OH","lat":39.961,"lon":-82.999,"rpp":93.8,"nomadBurnMo":1020,"rent1brMo":1280,"vacancyRate":4.8,"lqAi":1.54,"lqTrade":1.68,"qwiAccel":12.8,"liveOpenings":3640,"safetyScore":68,"overnightScore":66,"connectivity":93,"macroBoost":95,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Hyperscale Data Center Ops","Chip/Grid Electrician","Industrial Millwright","Warehouse Ops"]},{"id":"CVG","name":"Cincinnati-Northern KY","country":"US","region":"USA","zone":"Midwest","subregion":"Hamilton/Boone, OH-KY","lat":39.103,"lon":-84.512,"rpp":92.4,"nomadBurnMo":990,"rent1brMo":1260,"vacancyRate":4.7,"lqAi":1.32,"lqTrade":1.64,"qwiAccel":8.6,"liveOpenings":2860,"safetyScore":69,"overnightScore":68,"connectivity":94,"macroBoost":86,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Air Cargo Hub Logistics","Industrial Millwright","Commercial HVAC","Travel RN"]},{"id":"CLE","name":"Cleveland-Akron, OH","country":"US","region":"USA","zone":"Midwest","subregion":"Cuyahoga/Summit, OH","lat":41.499,"lon":-81.694,"rpp":92.2,"nomadBurnMo":980,"rent1brMo":1180,"vacancyRate":4.6,"lqAi":1.22,"lqTrade":1.66,"qwiAccel":7.2,"liveOpenings":2640,"safetyScore":64,"overnightScore":66,"connectivity":93,"macroBoost":82,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Healthcare/Travel RN","Industrial Millwright","Water Plant Operator","Pipefitter"]},{"id":"DSM","name":"Des Moines-I-80 Data Belt, IA","country":"US","region":"USA","zone":"Midwest","subregion":"Polk/Dallas County, IA","lat":41.587,"lon":-93.625,"rpp":89.6,"nomadBurnMo":960,"rent1brMo":1120,"vacancyRate":4.8,"lqAi":1.52,"lqTrade":1.68,"qwiAccel":10.6,"liveOpenings":1880,"safetyScore":79,"overnightScore":76,"connectivity":92,"macroBoost":92,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Data Center Critical Ops","Wind/Grid Lineman","Commercial Electrician","CDL-A"]},{"id":"CID","name":"Cedar Rapids-Iowa City, IA","country":"US","region":"USA","zone":"Midwest","subregion":"Linn/Johnson County, IA","lat":41.978,"lon":-91.666,"rpp":89.2,"nomadBurnMo":940,"rent1brMo":1040,"vacancyRate":4.9,"lqAi":1.26,"lqTrade":1.74,"qwiAccel":8.4,"liveOpenings":1320,"safetyScore":80,"overnightScore":78,"connectivity":91,"macroBoost":85,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Avionics/Industrial Tech","Food/Cold-Chain Millwright","Travel RN","CDL-A"]},{"id":"MSP","name":"Minneapolis-St. Paul, MN","country":"US","region":"USA","zone":"Midwest","subregion":"Hennepin/Ramsey, MN","lat":44.978,"lon":-93.265,"rpp":98.6,"nomadBurnMo":1120,"rent1brMo":1480,"vacancyRate":4.7,"lqAi":1.66,"lqTrade":1.52,"qwiAccel":7.4,"liveOpenings":4280,"safetyScore":71,"overnightScore":72,"connectivity":96,"macroBoost":86,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["MedTech Automation","Commercial Electrician","Data Center Ops","Travel RN"]},{"id":"DLH","name":"Duluth-North Shore, MN","country":"US","region":"USA","zone":"Midwest","subregion":"St. Louis County, MN","lat":46.787,"lon":-92.1,"rpp":93.2,"nomadBurnMo":1000,"rent1brMo":1140,"vacancyRate":4.7,"lqAi":0.86,"lqTrade":1.78,"qwiAccel":6.6,"liveOpenings":1080,"safetyScore":80,"overnightScore":92,"connectivity":86,"macroBoost":78,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Marine & Heavy Diesel","Industrial Millwright","USFS Seasonal","Travel RN"]},{"id":"RST","name":"Rochester-SE Minnesota, MN","country":"US","region":"USA","zone":"Midwest","subregion":"Olmsted County, MN","lat":44.012,"lon":-92.48,"rpp":95.4,"nomadBurnMo":1020,"rent1brMo":1260,"vacancyRate":5.0,"lqAi":1.22,"lqTrade":1.62,"qwiAccel":8.2,"liveOpenings":1460,"safetyScore":85,"overnightScore":78,"connectivity":92,"macroBoost":84,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Clinical/Travel RN","Hospital Facilities HVAC","Overnight Caregiver","Electrician"]},{"id":"MKE","name":"Milwaukee-Racine, WI","country":"US","region":"USA","zone":"Midwest","subregion":"Milwaukee/Racine, WI","lat":43.039,"lon":-87.906,"rpp":93.6,"nomadBurnMo":1020,"rent1brMo":1280,"vacancyRate":4.7,"lqAi":1.28,"lqTrade":1.76,"qwiAccel":8.8,"liveOpenings":2680,"safetyScore":66,"overnightScore":70,"connectivity":93,"macroBoost":88,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Mount Pleasant AI Data Center","Industrial Millwright","Commercial Electrician","CDL-A"]},{"id":"MSN","name":"Madison-South Central, WI","country":"US","region":"USA","zone":"Midwest","subregion":"Dane County, WI","lat":43.073,"lon":-89.401,"rpp":95.8,"nomadBurnMo":1060,"rent1brMo":1480,"vacancyRate":4.9,"lqAi":1.68,"lqTrade":1.54,"qwiAccel":8.6,"liveOpenings":1940,"safetyScore":83,"overnightScore":76,"connectivity":94,"macroBoost":86,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Health-IT / AI Workflow","Biotech Facilities","Electrician","Travel RN"]},{"id":"GRB","name":"Green Bay-Fox Valley, WI","country":"US","region":"USA","zone":"Midwest","subregion":"Brown/Outagamie, WI","lat":44.513,"lon":-88.013,"rpp":91.8,"nomadBurnMo":960,"rent1brMo":1080,"vacancyRate":4.9,"lqAi":0.88,"lqTrade":1.86,"qwiAccel":7.4,"liveOpenings":1380,"safetyScore":81,"overnightScore":82,"connectivity":90,"macroBoost":81,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Paper/Industrial Millwright","Marine Welder","CDL-A Freight","HVAC Tech"]},{"id":"DTW","name":"Detroit-Ann Arbor, MI","country":"US","region":"USA","zone":"Midwest","subregion":"Wayne/Washtenaw, MI","lat":42.331,"lon":-83.046,"rpp":94.2,"nomadBurnMo":1040,"rent1brMo":1340,"vacancyRate":4.6,"lqAi":1.62,"lqTrade":1.72,"qwiAccel":8.2,"liveOpenings":4420,"safetyScore":61,"overnightScore":68,"connectivity":94,"macroBoost":87,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["EV/Robotics Field Tech","Industrial Millwright","Commercial Electrician","AI Systems"]},{"id":"GRR","name":"Grand Rapids-West MI","country":"US","region":"USA","zone":"Midwest","subregion":"Kent/Ottawa County, MI","lat":42.963,"lon":-85.668,"rpp":92.8,"nomadBurnMo":990,"rent1brMo":1280,"vacancyRate":4.8,"lqAi":1.12,"lqTrade":1.84,"qwiAccel":8.6,"liveOpenings":2120,"safetyScore":76,"overnightScore":78,"connectivity":92,"macroBoost":84,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Automation/PLC Tech","Battery Plant Trades","Commercial HVAC","Travel RN"]},{"id":"TVC","name":"Traverse City-Northern MI","country":"US","region":"USA","zone":"Midwest","subregion":"Grand Traverse, MI","lat":44.763,"lon":-85.621,"rpp":94.6,"nomadBurnMo":1020,"rent1brMo":1360,"vacancyRate":4.9,"lqAi":0.78,"lqTrade":1.78,"qwiAccel":7.2,"liveOpenings":960,"safetyScore":86,"overnightScore":92,"connectivity":87,"macroBoost":78,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Great Lakes Seasonal","Marine Diesel","Electrician","Overnight Caregiver"]},{"id":"ORD","name":"Chicago-Aurora Data Belt, IL","country":"US","region":"USA","zone":"Midwest","subregion":"Cook/DuPage/Kane, IL","lat":41.878,"lon":-87.63,"rpp":99.7,"nomadBurnMo":1220,"rent1brMo":1780,"vacancyRate":4.4,"lqAi":1.76,"lqTrade":1.48,"qwiAccel":6.8,"liveOpenings":7420,"safetyScore":60,"overnightScore":54,"connectivity":97,"macroBoost":88,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Suburban Data Center Ops","Freight/Rail CDL-A","Elevator/Commercial Trades","Quant & AI"]},{"id":"IND","name":"Indianapolis-Lebanon, IN","country":"US","region":"USA","zone":"Midwest","subregion":"Marion/Boone County, IN","lat":39.768,"lon":-86.158,"rpp":92.5,"nomadBurnMo":990,"rent1brMo":1240,"vacancyRate":4.8,"lqAi":1.34,"lqTrade":1.72,"qwiAccel":9.8,"liveOpenings":3120,"safetyScore":66,"overnightScore":68,"connectivity":93,"macroBoost":90,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Pharma/Data Center Pipefitter","Warehouse Night-Shift","Commercial HVAC","CDL-A"]},{"id":"FWA","name":"Fort Wayne-NE Indiana, IN","country":"US","region":"USA","zone":"Midwest","subregion":"Allen County, IN","lat":41.079,"lon":-85.139,"rpp":90.4,"nomadBurnMo":940,"rent1brMo":1040,"vacancyRate":4.9,"lqAi":1.08,"lqTrade":1.84,"qwiAccel":10.2,"liveOpenings":1480,"safetyScore":75,"overnightScore":72,"connectivity":91,"macroBoost":89,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["AI Data Center Ops","Industrial Electrician","Millwright","CDL-A"]},{"id":"MCI","name":"Kansas City-De Soto, MO/KS","country":"US","region":"USA","zone":"Midwest","subregion":"Jackson/Johnson, MO-KS","lat":39.099,"lon":-94.579,"rpp":91.8,"nomadBurnMo":990,"rent1brMo":1240,"vacancyRate":4.8,"lqAi":1.42,"lqTrade":1.72,"qwiAccel":9.6,"liveOpenings":2940,"safetyScore":65,"overnightScore":70,"connectivity":93,"macroBoost":90,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["EV Battery Millwright","Data Center Ops","Rail/Freight CDL-A","Commercial HVAC"]},{"id":"STL","name":"St. Louis-Metro East, MO/IL","country":"US","region":"USA","zone":"Midwest","subregion":"St. Louis/St. Charles, MO","lat":38.627,"lon":-90.199,"rpp":91.6,"nomadBurnMo":980,"rent1brMo":1220,"vacancyRate":4.6,"lqAi":1.36,"lqTrade":1.62,"qwiAccel":7.2,"liveOpenings":2860,"safetyScore":60,"overnightScore":68,"connectivity":94,"macroBoost":83,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Aerospace Defense Tech","Barge/Heavy Diesel","Travel RN","Pipefitter"]},{"id":"ICT","name":"Wichita-Aviation Belt, KS","country":"US","region":"USA","zone":"Midwest","subregion":"Sedgwick County, KS","lat":37.687,"lon":-97.33,"rpp":90.6,"nomadBurnMo":930,"rent1brMo":980,"vacancyRate":4.9,"lqAi":1.06,"lqTrade":1.94,"qwiAccel":8.2,"liveOpenings":1580,"safetyScore":69,"overnightScore":76,"connectivity":91,"macroBoost":84,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Aircraft A&P / Avionics","Industrial Welder","CDL-A Freight","HVAC Tech"]},{"id":"OMA","name":"Omaha-Council Bluffs, NE/IA","country":"US","region":"USA","zone":"Midwest","subregion":"Douglas/Sarpy, NE-IA","lat":41.257,"lon":-95.935,"rpp":91.4,"nomadBurnMo":970,"rent1brMo":1180,"vacancyRate":4.9,"lqAi":1.52,"lqTrade":1.68,"qwiAccel":9.8,"liveOpenings":2140,"safetyScore":76,"overnightScore":74,"connectivity":93,"macroBoost":91,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Sarpy Data Center Ops","Rail/Union Pacific Trades","Commercial Electrician","CDL-A"]},{"id":"FSD","name":"Sioux Falls-I-29 Hub, SD","country":"US","region":"USA","zone":"Midwest","subregion":"Minnehaha County, SD","lat":43.546,"lon":-96.731,"rpp":91.2,"nomadBurnMo":940,"rent1brMo":1080,"vacancyRate":5.2,"lqAi":1.08,"lqTrade":1.78,"qwiAccel":9.2,"liveOpenings":1380,"safetyScore":82,"overnightScore":84,"connectivity":91,"macroBoost":84,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Zero State Income Tax","Commercial Electrician","Travel RN","CDL-A / Nomad Domicile"]},{"id":"RAP","name":"Rapid City-Black Hills, SD","country":"US","region":"USA","zone":"Midwest","subregion":"Pennington County, SD","lat":44.081,"lon":-103.231,"rpp":91.6,"nomadBurnMo":950,"rent1brMo":1120,"vacancyRate":5.1,"lqAi":0.78,"lqTrade":1.82,"qwiAccel":7.8,"liveOpenings":1040,"safetyScore":78,"overnightScore":96,"connectivity":87,"macroBoost":80,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Black Hills USFS Seasonal","Heavy Diesel","Lineman","SD Nomad Domicile Hub"]},{"id":"FAR","name":"Fargo-Williston Corridor, ND","country":"US","region":"USA","zone":"Midwest","subregion":"Cass/Williams County, ND","lat":46.877,"lon":-96.789,"rpp":91.0,"nomadBurnMo":940,"rent1brMo":1020,"vacancyRate":5.5,"lqAi":1.04,"lqTrade":1.96,"qwiAccel":9.4,"liveOpenings":1420,"safetyScore":80,"overnightScore":86,"connectivity":90,"macroBoost":85,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Bakken Heavy Diesel","Wind/Grid Lineman","Drone/Ag Robotics Tech","CDL-A Hazmat"]},{"id":"DFW","name":"Dallas-Fort Worth, TX","country":"US","region":"USA","zone":"South","subregion":"Dallas/Tarrant County, TX","lat":32.777,"lon":-96.797,"rpp":99.2,"nomadBurnMo":1100,"rent1brMo":1480,"vacancyRate":4.7,"lqAi":1.68,"lqTrade":1.58,"qwiAccel":10.2,"liveOpenings":7240,"safetyScore":65,"overnightScore":58,"connectivity":96,"macroBoost":93,"season":"Oct\u2013May Prime","channel":"DUAL","topHiring":["Data Center Power","CDL-A Hazmat","Aviation A&P","Warehouse Night-Shift"]},{"id":"AUS","name":"Austin-Round Rock, TX","country":"US","region":"USA","zone":"South","subregion":"Travis/Williamson, TX","lat":30.267,"lon":-97.743,"rpp":101.6,"nomadBurnMo":1150,"rent1brMo":1540,"vacancyRate":4.7,"lqAi":2.18,"lqTrade":1.46,"qwiAccel":9.6,"liveOpenings":4320,"safetyScore":70,"overnightScore":64,"connectivity":96,"macroBoost":91,"season":"Oct\u2013May Prime","channel":"DUAL","topHiring":["Chip/Robotics Field Tech","Data Center Ops","Commercial HVAC","AI Workflow"]},{"id":"HOU","name":"Houston-Energy Corridor, TX","country":"US","region":"USA","zone":"South","subregion":"Harris/Fort Bend, TX","lat":29.76,"lon":-95.37,"rpp":97.4,"nomadBurnMo":1060,"rent1brMo":1340,"vacancyRate":4.7,"lqAi":1.28,"lqTrade":1.94,"qwiAccel":8.8,"liveOpenings":6120,"safetyScore":59,"overnightScore":62,"connectivity":94,"macroBoost":90,"season":"Oct\u2013Apr Prime","channel":"AI_PROOF","topHiring":["Pipefitter/Welder","Storm Restoration","High-Voltage Lineman","Industrial Millwright"]},{"id":"SAT","name":"San Antonio-I-35 Belt, TX","country":"US","region":"USA","zone":"South","subregion":"Bexar County, TX","lat":29.424,"lon":-98.494,"rpp":94.6,"nomadBurnMo":1010,"rent1brMo":1240,"vacancyRate":4.7,"lqAi":1.38,"lqTrade":1.64,"qwiAccel":8.9,"liveOpenings":3120,"safetyScore":63,"overnightScore":68,"connectivity":94,"macroBoost":87,"season":"Oct\u2013Apr Prime","channel":"DUAL","topHiring":["Cybersecurity / Defense","Data Center Ops","Commercial HVAC","CDL-A"]},{"id":"ELP","name":"El Paso-Las Cruces, TX/NM","country":"US","region":"USA","zone":"South","subregion":"El Paso County, TX","lat":31.762,"lon":-106.485,"rpp":90.8,"nomadBurnMo":930,"rent1brMo":1040,"vacancyRate":4.8,"lqAi":0.92,"lqTrade":1.76,"qwiAccel":8.4,"liveOpenings":1860,"safetyScore":76,"overnightScore":90,"connectivity":91,"macroBoost":84,"season":"Oct\u2013Apr Prime","channel":"AI_PROOF","topHiring":["Cross-Border CDL-A","Utility Solar/BESS","Industrial Electrician","Warehouse Ops"]},{"id":"MAF","name":"Midland-Odessa / Abilene AI, TX","country":"US","region":"USA","zone":"South","subregion":"Midland/Taylor County, TX","lat":31.997,"lon":-102.078,"rpp":94.2,"nomadBurnMo":990,"rent1brMo":1260,"vacancyRate":5.6,"lqAi":0.96,"lqTrade":2.24,"qwiAccel":12.8,"liveOpenings":2480,"safetyScore":68,"overnightScore":88,"connectivity":88,"macroBoost":94,"season":"Oct\u2013Apr Prime","channel":"DUAL","topHiring":["Abilene AI Megacenter Trades","Oilfield/Power Electrician","Heavy Diesel","CDL-A Hazmat"]},{"id":"OKC","name":"Oklahoma City-I-40 Hub, OK","country":"US","region":"USA","zone":"South","subregion":"Oklahoma County, OK","lat":35.468,"lon":-97.516,"rpp":87.2,"nomadBurnMo":920,"rent1brMo":1020,"vacancyRate":4.9,"lqAi":1.12,"lqTrade":1.78,"qwiAccel":8.6,"liveOpenings":2340,"safetyScore":65,"overnightScore":76,"connectivity":92,"macroBoost":85,"season":"Mar\u2013Nov Prime","channel":"AI_PROOF","topHiring":["Tinker Aviation A&P","Storm Restoration","Wind/Grid Lineman","CDL-A"]},{"id":"TUL","name":"Tulsa-Green Country, OK","country":"US","region":"USA","zone":"South","subregion":"Tulsa County, OK","lat":36.154,"lon":-95.993,"rpp":87.4,"nomadBurnMo":910,"rent1brMo":1010,"vacancyRate":4.9,"lqAi":1.22,"lqTrade":1.76,"qwiAccel":8.4,"liveOpenings":1920,"safetyScore":66,"overnightScore":78,"connectivity":92,"macroBoost":85,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["Remote-Worker Friendly Hub","Aerospace Mechanic","Data Center Ops","Pipefitter"]},{"id":"XNA","name":"Bentonville-NW Arkansas, AR","country":"US","region":"USA","zone":"South","subregion":"Benton/Washington, AR","lat":36.372,"lon":-94.209,"rpp":86.8,"nomadBurnMo":920,"rent1brMo":1140,"vacancyRate":5.0,"lqAi":1.48,"lqTrade":1.66,"qwiAccel":10.6,"liveOpenings":2180,"safetyScore":82,"overnightScore":84,"connectivity":93,"macroBoost":88,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["Supply Chain / Fleet Ops","Commercial HVAC","Electrician","AI Workflow"]},{"id":"LIT","name":"Little Rock-Central AR","country":"US","region":"USA","zone":"South","subregion":"Pulaski County, AR","lat":34.746,"lon":-92.29,"rpp":86.1,"nomadBurnMo":900,"rent1brMo":980,"vacancyRate":4.7,"lqAi":0.94,"lqTrade":1.68,"qwiAccel":7.4,"liveOpenings":1540,"safetyScore":60,"overnightScore":78,"connectivity":91,"macroBoost":80,"season":"Mar\u2013Nov Prime","channel":"AI_PROOF","topHiring":["Lowest US RPP (86.1)","CDL-A Freight","Travel RN","Industrial Millwright"]},{"id":"MSY","name":"New Orleans-Baton Rouge, LA","country":"US","region":"USA","zone":"South","subregion":"Orleans/E. Baton Rouge, LA","lat":29.951,"lon":-90.072,"rpp":87.8,"nomadBurnMo":960,"rent1brMo":1220,"vacancyRate":4.8,"lqAi":0.88,"lqTrade":1.94,"qwiAccel":8.2,"liveOpenings":2680,"safetyScore":55,"overnightScore":66,"connectivity":91,"macroBoost":86,"season":"Oct\u2013Apr Prime","channel":"AI_PROOF","topHiring":["LNG/Petrochem Pipefitter","Marine Diesel","Storm Restoration","Industrial Welder"]},{"id":"JAN","name":"Jackson-Canton Data Hub, MS","country":"US","region":"USA","zone":"South","subregion":"Madison/Hinds County, MS","lat":32.299,"lon":-90.185,"rpp":87.6,"nomadBurnMo":910,"rent1brMo":1040,"vacancyRate":4.9,"lqAi":0.98,"lqTrade":1.82,"qwiAccel":10.4,"liveOpenings":1680,"safetyScore":58,"overnightScore":74,"connectivity":89,"macroBoost":90,"season":"Oct\u2013Apr Prime","channel":"DUAL","topHiring":["Canton Hyperscale Data Centers","Commercial Electrician","Shipbuilding/Welder","CDL-A"]},{"id":"HSV","name":"Huntsville-Rocket City, AL","country":"US","region":"USA","zone":"South","subregion":"Madison County, AL","lat":34.73,"lon":-86.586,"rpp":90.4,"nomadBurnMo":960,"rent1brMo":1160,"vacancyRate":4.9,"lqAi":1.94,"lqTrade":1.66,"qwiAccel":11.8,"liveOpenings":2240,"safetyScore":75,"overnightScore":76,"connectivity":93,"macroBoost":92,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["Aerospace/Robotics Tech","AI Security","Commercial Electrician","Fiber Splicer"]},{"id":"BHM","name":"Birmingham-Mobile Coastal, AL","country":"US","region":"USA","zone":"South","subregion":"Jefferson/Mobile, AL","lat":33.519,"lon":-86.81,"rpp":89.8,"nomadBurnMo":950,"rent1brMo":1140,"vacancyRate":4.7,"lqAi":0.96,"lqTrade":1.76,"qwiAccel":7.8,"liveOpenings":2120,"safetyScore":60,"overnightScore":74,"connectivity":91,"macroBoost":83,"season":"Mar\u2013Nov Prime","channel":"AI_PROOF","topHiring":["Marine/Shipyard Welder","Industrial Millwright","Travel RN","CDL-A"]},{"id":"BNA","name":"Nashville-Middle TN","country":"US","region":"USA","zone":"South","subregion":"Davidson/Rutherford, TN","lat":36.163,"lon":-86.782,"rpp":95.4,"nomadBurnMo":1050,"rent1brMo":1540,"vacancyRate":4.6,"lqAi":1.26,"lqTrade":1.68,"qwiAccel":8.9,"liveOpenings":2940,"safetyScore":66,"overnightScore":72,"connectivity":93,"macroBoost":84,"season":"Mar\u2013Nov Prime","channel":"AI_PROOF","topHiring":["Commercial HVAC","Warehouse Ops","Electrician","Travel RN"]},{"id":"TYS","name":"Knoxville-Oak Ridge, TN","country":"US","region":"USA","zone":"South","subregion":"Knox/Anderson County, TN","lat":35.961,"lon":-83.921,"rpp":92.2,"nomadBurnMo":980,"rent1brMo":1320,"vacancyRate":4.8,"lqAi":1.34,"lqTrade":1.74,"qwiAccel":9.1,"liveOpenings":1960,"safetyScore":74,"overnightScore":84,"connectivity":92,"macroBoost":87,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["Oak Ridge Energy/Lab Trades","Smoky Mtn Seasonal","Commercial Electrician","Overnight Caregiver"]},{"id":"MEM","name":"Memphis-Logistics Superhub, TN","country":"US","region":"USA","zone":"South","subregion":"Shelby County, TN","lat":35.15,"lon":-90.049,"rpp":90.6,"nomadBurnMo":960,"rent1brMo":1140,"vacancyRate":4.8,"lqAi":1.18,"lqTrade":1.92,"qwiAccel":9.4,"liveOpenings":2840,"safetyScore":54,"overnightScore":64,"connectivity":93,"macroBoost":90,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["AI Supercluster Facilities","Air Cargo Night-Shift","CDL-A Hazmat","Industrial Millwright"]},{"id":"SDF","name":"Louisville-Lexington, KY","country":"US","region":"USA","zone":"South","subregion":"Jefferson/Fayette, KY","lat":38.253,"lon":-85.759,"rpp":90.8,"nomadBurnMo":960,"rent1brMo":1160,"vacancyRate":4.8,"lqAi":1.08,"lqTrade":1.78,"qwiAccel":8.6,"liveOpenings":2580,"safetyScore":66,"overnightScore":74,"connectivity":93,"macroBoost":85,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["UPS Worldport Logistics","EV Battery Millwright","Commercial HVAC","CDL-A"]},{"id":"ATL","name":"Atlanta-Covington Data Belt, GA","country":"US","region":"USA","zone":"South","subregion":"Fulton/Newton County, GA","lat":33.749,"lon":-84.388,"rpp":97.6,"nomadBurnMo":1100,"rent1brMo":1540,"vacancyRate":4.7,"lqAi":1.66,"lqTrade":1.56,"qwiAccel":9.6,"liveOpenings":5480,"safetyScore":61,"overnightScore":58,"connectivity":95,"macroBoost":92,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["Data Center Critical Ops","Fiber Splicer","Aviation A&P","Commercial Estimator"]},{"id":"SAV","name":"Savannah-Coastal EV Hub, GA","country":"US","region":"USA","zone":"South","subregion":"Chatham/Bryan County, GA","lat":32.081,"lon":-81.091,"rpp":94.2,"nomadBurnMo":1020,"rent1brMo":1440,"vacancyRate":5.0,"lqAi":1.02,"lqTrade":1.88,"qwiAccel":11.4,"liveOpenings":1980,"safetyScore":68,"overnightScore":72,"connectivity":92,"macroBoost":91,"season":"Oct\u2013May Prime","channel":"AI_PROOF","topHiring":["Port CDL-A / Cranes","EV Metaplant Millwright","Marine Diesel","Commercial Electrician"]},{"id":"TPA","name":"Tampa Bay-I-4 Corridor, FL","country":"US","region":"USA","zone":"South","subregion":"Hillsborough/Pinellas, FL","lat":27.951,"lon":-82.457,"rpp":101.8,"nomadBurnMo":1160,"rent1brMo":1680,"vacancyRate":4.6,"lqAi":1.38,"lqTrade":1.58,"qwiAccel":8.2,"liveOpenings":4620,"safetyScore":70,"overnightScore":62,"connectivity":95,"macroBoost":85,"season":"Nov\u2013Apr Prime","channel":"DUAL","topHiring":["Storm/Roofing Restoration","Commercial HVAC","Marine Diesel","Cybersecurity"]},{"id":"JAX","name":"Jacksonville-Space Coast, FL","country":"US","region":"USA","zone":"South","subregion":"Duval/Brevard County, FL","lat":30.332,"lon":-81.656,"rpp":99.4,"nomadBurnMo":1100,"rent1brMo":1460,"vacancyRate":4.8,"lqAi":1.34,"lqTrade":1.72,"qwiAccel":9.2,"liveOpenings":3480,"safetyScore":68,"overnightScore":68,"connectivity":94,"macroBoost":89,"season":"Oct\u2013May Prime","channel":"DUAL","topHiring":["Aerospace Launch Tech","Port/Navy Welder","Solar/HVAC","CDL-A"]},{"id":"MIA","name":"Miami-Fort Lauderdale, FL","country":"US","region":"USA","zone":"South","subregion":"Miami-Dade/Broward, FL","lat":25.762,"lon":-80.192,"rpp":106.8,"nomadBurnMo":1320,"rent1brMo":2180,"vacancyRate":4.4,"lqAi":1.34,"lqTrade":1.44,"qwiAccel":6.8,"liveOpenings":5640,"safetyScore":64,"overnightScore":46,"connectivity":97,"macroBoost":83,"season":"Nov\u2013Apr Prime","channel":"AI_PROOF","topHiring":["Marine/Yacht Diesel","Commercial HVAC","Storm Restoration","Travel RN"]},{"id":"GSP","name":"Greenville-Spartanburg, SC","country":"US","region":"USA","zone":"South","subregion":"Greenville/Spartanburg, SC","lat":34.853,"lon":-82.394,"rpp":92.8,"nomadBurnMo":980,"rent1brMo":1280,"vacancyRate":4.9,"lqAi":1.16,"lqTrade":1.86,"qwiAccel":9.8,"liveOpenings":2340,"safetyScore":74,"overnightScore":76,"connectivity":92,"macroBoost":89,"season":"Mar\u2013Nov Prime","channel":"AI_PROOF","topHiring":["Auto/Robotics Millwright","Commercial Electrician","Warehouse Ops","Travel RN"]},{"id":"CHS","name":"Charleston-Lowcountry, SC","country":"US","region":"USA","zone":"South","subregion":"Charleston/Berkeley, SC","lat":32.777,"lon":-79.931,"rpp":96.4,"nomadBurnMo":1060,"rent1brMo":1640,"vacancyRate":4.9,"lqAi":1.28,"lqTrade":1.76,"qwiAccel":9.4,"liveOpenings":2180,"safetyScore":72,"overnightScore":68,"connectivity":93,"macroBoost":88,"season":"Oct\u2013May Prime","channel":"DUAL","topHiring":["Aerospace Assembly","Port/Marine Trades","Data Center Ops","Commercial HVAC"]},{"id":"RDU","name":"Raleigh-Durham-RTP, NC","country":"US","region":"USA","zone":"South","subregion":"Wake/Durham County, NC","lat":35.78,"lon":-78.638,"rpp":97.2,"nomadBurnMo":1070,"rent1brMo":1460,"vacancyRate":4.6,"lqAi":1.92,"lqTrade":1.42,"qwiAccel":9.6,"liveOpenings":3320,"safetyScore":77,"overnightScore":64,"connectivity":95,"macroBoost":89,"season":"Mar\u2013Nov Prime","channel":"AI_TECH","topHiring":["ML/AI Workflow","Biotech Facilities","Data Center Ops","Travel RN"]},{"id":"CLT","name":"Charlotte-Piedmont, NC","country":"US","region":"USA","zone":"South","subregion":"Mecklenburg/Cabarrus, NC","lat":35.227,"lon":-80.843,"rpp":96.4,"nomadBurnMo":1060,"rent1brMo":1480,"vacancyRate":4.7,"lqAi":1.52,"lqTrade":1.62,"qwiAccel":9.2,"liveOpenings":4180,"safetyScore":68,"overnightScore":66,"connectivity":95,"macroBoost":88,"season":"Mar\u2013Nov Prime","channel":"DUAL","topHiring":["Grid/Nuclear Trades","AI Risk/Fintech","Commercial Electrician","CDL-A"]},{"id":"AVL","name":"Asheville-Blue Ridge, NC","country":"US","region":"USA","zone":"South","subregion":"Buncombe County, NC","lat":35.595,"lon":-82.552,"rpp":96.2,"nomadBurnMo":1040,"rent1brMo":1480,"vacancyRate":5.0,"lqAi":0.92,"lqTrade":1.78,"qwiAccel":8.8,"liveOpenings":1340,"safetyScore":76,"overnightScore":88,"connectivity":89,"macroBoost":82,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Infrastructure/Storm Rebuild","USFS Seasonal","Commercial HVAC","Overnight Caregiver"]},{"id":"NOVA","name":"Ashburn-Northern VA / DC","country":"US","region":"USA","zone":"South","subregion":"Loudoun/Fairfax/DC, VA","lat":39.044,"lon":-77.487,"rpp":108.6,"nomadBurnMo":1340,"rent1brMo":2140,"vacancyRate":5.2,"lqAi":2.42,"lqTrade":1.58,"qwiAccel":14.2,"liveOpenings":6840,"safetyScore":81,"overnightScore":52,"connectivity":98,"macroBoost":98,"season":"Apr\u2013Nov Prime","channel":"DUAL","topHiring":["Global #1 Data Center Hub","High-Voltage Electrician","AI Security","Pipefitter"]},{"id":"RIC","name":"Richmond-Hampton Roads, VA","country":"US","region":"USA","zone":"South","subregion":"Henrico/Norfolk, VA","lat":37.541,"lon":-77.436,"rpp":96.8,"nomadBurnMo":1060,"rent1brMo":1440,"vacancyRate":4.9,"lqAi":1.38,"lqTrade":1.76,"qwiAccel":9.8,"liveOpenings":3180,"safetyScore":70,"overnightScore":66,"connectivity":94,"macroBoost":91,"season":"Apr\u2013Nov Prime","channel":"DUAL","topHiring":["Shipyard Welder/Marine","Henrico Data Center Ops","Commercial Electrician","CDL-A"]},{"id":"CRW","name":"Charleston-Morgantown, WV","country":"US","region":"USA","zone":"South","subregion":"Kanawha/Monongalia, WV","lat":38.35,"lon":-81.633,"rpp":87.4,"nomadBurnMo":910,"rent1brMo":940,"vacancyRate":4.8,"lqAi":0.78,"lqTrade":1.84,"qwiAccel":7.4,"liveOpenings":1180,"safetyScore":72,"overnightScore":88,"connectivity":86,"macroBoost":81,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Lowest Rent RPP (54.4)","Grid/Energy Lineman","Pipefitter/Welder","Travel RN"]},{"id":"BWI","name":"Baltimore-Columbia, MD","country":"US","region":"USA","zone":"South","subregion":"Baltimore/Howard, MD","lat":39.29,"lon":-76.612,"rpp":102.6,"nomadBurnMo":1180,"rent1brMo":1640,"vacancyRate":4.6,"lqAi":1.72,"lqTrade":1.52,"qwiAccel":7.4,"liveOpenings":3420,"safetyScore":62,"overnightScore":56,"connectivity":96,"macroBoost":86,"season":"Apr\u2013Nov Prime","channel":"DUAL","topHiring":["Cybersecurity / Federal","Port/Crane Mechanics","Travel RN","Commercial HVAC"]},{"id":"ILG","name":"Wilmington-Dover, DE","country":"US","region":"USA","zone":"South","subregion":"New Castle/Kent, DE","lat":39.745,"lon":-75.547,"rpp":98.3,"nomadBurnMo":1080,"rent1brMo":1460,"vacancyRate":4.6,"lqAi":1.24,"lqTrade":1.62,"qwiAccel":7.2,"liveOpenings":1380,"safetyScore":70,"overnightScore":62,"connectivity":94,"macroBoost":82,"season":"Apr\u2013Nov Prime","channel":"AI_PROOF","topHiring":["No Sales Tax Hub","Chemical/Pharma Millwright","CDL-A Freight","Electrician"]},{"id":"PWM","name":"Portland-Midcoast, ME","country":"US","region":"USA","zone":"Northeast","subregion":"Cumberland/Knox, ME","lat":43.659,"lon":-70.257,"rpp":97.1,"nomadBurnMo":1120,"rent1brMo":1780,"vacancyRate":4.7,"lqAi":0.98,"lqTrade":1.78,"qwiAccel":6.8,"liveOpenings":1620,"safetyScore":86,"overnightScore":82,"connectivity":89,"macroBoost":80,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Bath/Marine Diesel & Weld","Acadia NPS Seasonal","Overnight Caregiver","Electrician"]},{"id":"BGR","name":"Bangor-Downeast, ME","country":"US","region":"USA","zone":"Northeast","subregion":"Penobscot/Hancock, ME","lat":44.801,"lon":-68.778,"rpp":94.6,"nomadBurnMo":1020,"rent1brMo":1240,"vacancyRate":4.8,"lqAi":0.74,"lqTrade":1.82,"qwiAccel":6.4,"liveOpenings":980,"safetyScore":85,"overnightScore":92,"connectivity":85,"macroBoost":77,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Grid Lineman","Forestry/Heavy Diesel","Travel RN","Acadia Seasonal"]},{"id":"MHT","name":"Manchester-Seacoast, NH","country":"US","region":"USA","zone":"Northeast","subregion":"Hillsborough/Rockingham, NH","lat":42.996,"lon":-71.455,"rpp":104.4,"nomadBurnMo":1160,"rent1brMo":1680,"vacancyRate":4.8,"lqAi":1.46,"lqTrade":1.68,"qwiAccel":7.6,"liveOpenings":1940,"safetyScore":87,"overnightScore":80,"connectivity":94,"macroBoost":85,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Zero Income/Sales Tax","Defense Electronics","Shipyard/HVAC Trades","Travel RN"]},{"id":"BTV","name":"Burlington-Green Mtns, VT","country":"US","region":"USA","zone":"Northeast","subregion":"Chittenden County, VT","lat":44.476,"lon":-73.212,"rpp":101.8,"nomadBurnMo":1120,"rent1brMo":1640,"vacancyRate":4.7,"lqAi":1.14,"lqTrade":1.68,"qwiAccel":6.4,"liveOpenings":1040,"safetyScore":85,"overnightScore":86,"connectivity":88,"macroBoost":78,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Heat-Pump HVAC","Travel RN","Water Plant Operator","Solar Installer"]},{"id":"BOS","name":"Boston-Cambridge, MA","country":"US","region":"USA","zone":"Northeast","subregion":"Suffolk/Middlesex, MA","lat":42.36,"lon":-71.059,"rpp":106.7,"nomadBurnMo":1380,"rent1brMo":2560,"vacancyRate":4.4,"lqAi":2.38,"lqTrade":1.34,"qwiAccel":7.2,"liveOpenings":5540,"safetyScore":78,"overnightScore":44,"connectivity":98,"macroBoost":89,"season":"May\u2013Oct Prime","channel":"AI_TECH","topHiring":["ML/Robotics Systems","Biotech Facilities","Elevator/Commercial Trades","Travel RN"]},{"id":"ORH","name":"Worcester-Pioneer Valley, MA","country":"US","region":"USA","zone":"Northeast","subregion":"Worcester/Hampden, MA","lat":42.263,"lon":-71.802,"rpp":103.2,"nomadBurnMo":1180,"rent1brMo":1620,"vacancyRate":4.6,"lqAi":1.22,"lqTrade":1.66,"qwiAccel":7.1,"liveOpenings":1840,"safetyScore":74,"overnightScore":66,"connectivity":94,"macroBoost":82,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Commercial Electrician","Warehouse Night-Shift","Overnight Caregiver","HVAC Tech"]},{"id":"PVD","name":"Providence-Newport, RI","country":"US","region":"USA","zone":"Northeast","subregion":"Providence County, RI","lat":41.824,"lon":-71.413,"rpp":103.6,"nomadBurnMo":1180,"rent1brMo":1680,"vacancyRate":4.6,"lqAi":1.14,"lqTrade":1.68,"qwiAccel":7.2,"liveOpenings":1620,"safetyScore":76,"overnightScore":58,"connectivity":95,"macroBoost":84,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Offshore Wind / Marine","Submarine/Shipyard Welder","Commercial HVAC","Travel RN"]},{"id":"BDL","name":"Hartford-New London, CT","country":"US","region":"USA","zone":"Northeast","subregion":"Hartford/New London, CT","lat":41.766,"lon":-72.673,"rpp":104.1,"nomadBurnMo":1200,"rent1brMo":1580,"vacancyRate":4.7,"lqAi":1.42,"lqTrade":1.74,"qwiAccel":7.8,"liveOpenings":2480,"safetyScore":75,"overnightScore":60,"connectivity":95,"macroBoost":86,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Electric Boat/Submarine Weld","Aerospace A&P","Grid Lineman","AI Risk/Insurance"]},{"id":"NYC","name":"New York-Newark, NY/NJ","country":"US","region":"USA","zone":"Northeast","subregion":"NYC / Essex County, NY-NJ","lat":40.713,"lon":-74.006,"rpp":109.9,"nomadBurnMo":1520,"rent1brMo":2780,"vacancyRate":4.3,"lqAi":2.08,"lqTrade":1.32,"qwiAccel":5.8,"liveOpenings":9120,"safetyScore":72,"overnightScore":36,"connectivity":99,"macroBoost":87,"season":"Apr\u2013Nov Prime","channel":"AI_TECH","topHiring":["Quant & AI Systems","Union Elevator/Electrician","Port CDL-A","Travel RN"]},{"id":"ALB","name":"Albany-Hudson Valley, NY","country":"US","region":"USA","zone":"Northeast","subregion":"Albany/Saratoga, NY","lat":42.653,"lon":-73.756,"rpp":101.2,"nomadBurnMo":1120,"rent1brMo":1440,"vacancyRate":4.7,"lqAi":1.46,"lqTrade":1.66,"qwiAccel":8.2,"liveOpenings":1960,"safetyScore":77,"overnightScore":76,"connectivity":93,"macroBoost":88,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Semiconductor Fab Tech","Grid Electrician","Water Operator","Travel RN"]},{"id":"SYR","name":"Syracuse-Finger Lakes, NY","country":"US","region":"USA","zone":"Northeast","subregion":"Onondaga County, NY","lat":43.048,"lon":-76.147,"rpp":96.8,"nomadBurnMo":1040,"rent1brMo":1260,"vacancyRate":4.9,"lqAi":1.28,"lqTrade":1.78,"qwiAccel":10.8,"liveOpenings":1840,"safetyScore":73,"overnightScore":82,"connectivity":92,"macroBoost":92,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Megafab Pipefitter/Electrician","Commercial HVAC","CDL-A","Travel RN"]},{"id":"BUF","name":"Buffalo-Rochester, NY","country":"US","region":"USA","zone":"Northeast","subregion":"Erie/Monroe County, NY","lat":42.886,"lon":-78.878,"rpp":96.2,"nomadBurnMo":1020,"rent1brMo":1240,"vacancyRate":4.7,"lqAi":1.18,"lqTrade":1.72,"qwiAccel":7.6,"liveOpenings":2140,"safetyScore":70,"overnightScore":78,"connectivity":93,"macroBoost":83,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Industrial Millwright","Hydro Grid Trades","Overnight Caregiver","Fiber Splicer"]},{"id":"PIT","name":"Pittsburgh-Robotics Belt, PA","country":"US","region":"USA","zone":"Northeast","subregion":"Allegheny County, PA","lat":40.441,"lon":-79.996,"rpp":94.6,"nomadBurnMo":1030,"rent1brMo":1280,"vacancyRate":4.6,"lqAi":1.82,"lqTrade":1.58,"qwiAccel":7.8,"liveOpenings":2840,"safetyScore":73,"overnightScore":68,"connectivity":94,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Robotics Field Tech","Industrial Millwright","Water Plant Operator","Travel RN"]},{"id":"PHL","name":"Philadelphia-Lehigh Valley, PA","country":"US","region":"USA","zone":"Northeast","subregion":"Philadelphia/Lehigh, PA","lat":39.953,"lon":-75.165,"rpp":101.4,"nomadBurnMo":1180,"rent1brMo":1640,"vacancyRate":4.5,"lqAi":1.54,"lqTrade":1.62,"qwiAccel":7.4,"liveOpenings":4860,"safetyScore":64,"overnightScore":56,"connectivity":96,"macroBoost":86,"season":"Apr\u2013Nov Prime","channel":"DUAL","topHiring":["I-78 Warehouse/CDL-A","Pharma Pipefitter","Commercial Electrician","AI Security"]},{"id":"MDT","name":"Harrisburg-Central PA","country":"US","region":"USA","zone":"Northeast","subregion":"Dauphin/Cumberland, PA","lat":40.273,"lon":-76.887,"rpp":95.4,"nomadBurnMo":1010,"rent1brMo":1240,"vacancyRate":4.8,"lqAi":1.14,"lqTrade":1.82,"qwiAccel":8.8,"liveOpenings":1960,"safetyScore":76,"overnightScore":74,"connectivity":93,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["I-81 Freight/CDL-A Hub","Nuclear/Data Center Trades","Warehouse Night-Shift","Commercial HVAC"]},{"id":"YVR","name":"Vancouver-Squamish, BC","country":"CA","region":"Canada","zone":"West","subregion":"Metro Vancouver, BC","lat":49.283,"lon":-123.121,"rpp":115.4,"nomadBurnMo":1380,"rent1brMo":1960,"vacancyRate":3.2,"lqAi":2.04,"lqTrade":1.46,"qwiAccel":7.1,"liveOpenings":4240,"safetyScore":76,"overnightScore":78,"connectivity":97,"macroBoost":87,"season":"May\u2013Oct Prime","channel":"AI_TECH","topHiring":["AI Systems","Marine Diesel","Commercial HVAC","BC Parks Seasonal"]},{"id":"YYJ","name":"Victoria-Vancouver Island, BC","country":"CA","region":"Canada","zone":"West","subregion":"Capital Regional, BC","lat":48.428,"lon":-123.366,"rpp":108.6,"nomadBurnMo":1240,"rent1brMo":1680,"vacancyRate":3.3,"lqAi":1.34,"lqTrade":1.64,"qwiAccel":7.4,"liveOpenings":1740,"safetyScore":82,"overnightScore":84,"connectivity":94,"macroBoost":83,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Marine/Shipyard Trades","Overnight Caregiver","Electrician","Seasonal Parks"]},{"id":"YLW","name":"Kelowna-Okanagan, BC","country":"CA","region":"Canada","zone":"West","subregion":"Central Okanagan, BC","lat":49.888,"lon":-119.496,"rpp":99.4,"nomadBurnMo":1080,"rent1brMo":1460,"vacancyRate":3.2,"lqAi":1.08,"lqTrade":1.74,"qwiAccel":7.4,"liveOpenings":1520,"safetyScore":78,"overnightScore":94,"connectivity":90,"macroBoost":80,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["BC Wildland Fire","Harvest & Resort Seasonal","Red Seal Electrician","Caregiver"]},{"id":"YKA","name":"Kamloops-Thompson, BC","country":"CA","region":"Canada","zone":"West","subregion":"Thompson-Nicola, BC","lat":50.674,"lon":-120.327,"rpp":95.8,"nomadBurnMo":1010,"rent1brMo":1340,"vacancyRate":3.4,"lqAi":0.78,"lqTrade":1.86,"qwiAccel":7.8,"liveOpenings":1120,"safetyScore":74,"overnightScore":96,"connectivity":88,"macroBoost":81,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Wildland Fire / Forestry","Heavy Diesel","Class 1 CDL","Mining Millwright"]},{"id":"YXS","name":"Prince George-Northern BC","country":"CA","region":"Canada","zone":"West","subregion":"Fraser-Fort George, BC","lat":53.917,"lon":-122.749,"rpp":92.4,"nomadBurnMo":960,"rent1brMo":1140,"vacancyRate":3.6,"lqAi":0.64,"lqTrade":2.04,"qwiAccel":8.6,"liveOpenings":1180,"safetyScore":68,"overnightScore":97,"connectivity":85,"macroBoost":84,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["LNG/Pipeline Welder","Industrial Millwright","Heavy Diesel","Class 1 Log/Haul"]},{"id":"YXT","name":"Terrace-Kitimat LNG Belt, BC","country":"CA","region":"Canada","zone":"West","subregion":"Kitimat-Stikine, BC","lat":54.518,"lon":-128.603,"rpp":95.2,"nomadBurnMo":1020,"rent1brMo":1280,"vacancyRate":3.9,"lqAi":0.58,"lqTrade":2.18,"qwiAccel":9.8,"liveOpenings":980,"safetyScore":72,"overnightScore":96,"connectivity":82,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Camp/Per-Diem Pipefitter","Red Seal Electrician","Marine Port Trades","Millwright"]},{"id":"YYC","name":"Calgary-Bow Valley, AB","country":"CA","region":"Canada","zone":"West","subregion":"Alberta Div. 6","lat":51.045,"lon":-114.072,"rpp":96.8,"nomadBurnMo":1060,"rent1brMo":1340,"vacancyRate":3.6,"lqAi":1.52,"lqTrade":1.9,"qwiAccel":14.4,"liveOpenings":3860,"safetyScore":80,"overnightScore":90,"connectivity":94,"macroBoost":92,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Alberta +14.4% Vacancy Surge","Red Seal Electrician","Solar/Grid Trades","Data Center Ops"]},{"id":"YEG","name":"Edmonton-Industrial, AB","country":"CA","region":"Canada","zone":"West","subregion":"Alberta Div. 11","lat":53.546,"lon":-113.494,"rpp":93.4,"nomadBurnMo":1010,"rent1brMo":1120,"vacancyRate":3.5,"lqAi":1.28,"lqTrade":1.96,"qwiAccel":14.2,"liveOpenings":3180,"safetyScore":74,"overnightScore":86,"connectivity":93,"macroBoost":90,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Pipefitter/Welder","Industrial Millwright","Class 1 CDL Driver","Commercial HVAC"]},{"id":"YMM","name":"Fort McMurray-Wood Buffalo, AB","country":"CA","region":"Canada","zone":"West","subregion":"Alberta Div. 16","lat":56.726,"lon":-111.38,"rpp":98.4,"nomadBurnMo":1080,"rent1brMo":1260,"vacancyRate":4.2,"lqAi":0.72,"lqTrade":2.34,"qwiAccel":14.8,"liveOpenings":1840,"safetyScore":74,"overnightScore":92,"connectivity":86,"macroBoost":91,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Camp-Provided Heavy Diesel","FIFO Millwright/Welder","High-Voltage Electrician","Class 1 Hazmat"]},{"id":"YQL","name":"Lethbridge-Medicine Hat, AB","country":"CA","region":"Canada","zone":"West","subregion":"Alberta Div. 1 & 2","lat":49.694,"lon":-112.842,"rpp":91.2,"nomadBurnMo":940,"rent1brMo":1040,"vacancyRate":3.6,"lqAi":0.76,"lqTrade":1.92,"qwiAccel":13.6,"liveOpenings":1240,"safetyScore":79,"overnightScore":92,"connectivity":89,"macroBoost":86,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Wind & Utility Solar Crew","Ag/Heavy Diesel","Commercial HVAC","Class 1 Freight"]},{"id":"YQU","name":"Grande Prairie-Peace River, AB","country":"CA","region":"Canada","zone":"West","subregion":"Alberta Div. 19","lat":55.171,"lon":-118.795,"rpp":93.6,"nomadBurnMo":980,"rent1brMo":1090,"vacancyRate":4.0,"lqAi":0.64,"lqTrade":2.16,"qwiAccel":14.4,"liveOpenings":1260,"safetyScore":72,"overnightScore":94,"connectivity":85,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["AI Power/Gas Data Centers","Heavy Diesel","Industrial Welder","Class 1 Oilfield"]},{"id":"YQF","name":"Red Deer-QE2 Corridor, AB","country":"CA","region":"Canada","zone":"West","subregion":"Alberta Div. 8","lat":52.268,"lon":-113.811,"rpp":92.2,"nomadBurnMo":960,"rent1brMo":1080,"vacancyRate":3.6,"lqAi":0.82,"lqTrade":1.94,"qwiAccel":14.0,"liveOpenings":1180,"safetyScore":73,"overnightScore":88,"connectivity":91,"macroBoost":87,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Highway 2 Logistics CDL","Millwright","Commercial Electrician","HVAC Tech"]},{"id":"YXE","name":"Saskatoon-Potash Belt, SK","country":"CA","region":"Canada","zone":"Prairies","subregion":"Saskatchewan Div. 11","lat":52.158,"lon":-106.67,"rpp":89.6,"nomadBurnMo":940,"rent1brMo":1040,"vacancyRate":3.5,"lqAi":0.94,"lqTrade":1.94,"qwiAccel":9.2,"liveOpenings":1620,"safetyScore":72,"overnightScore":88,"connectivity":89,"macroBoost":85,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Potash/Mining Millwright","Heavy Diesel","Class 1 Driver","Red Seal Electrician"]},{"id":"YQR","name":"Regina-Southern SK","country":"CA","region":"Canada","zone":"Prairies","subregion":"Saskatchewan Div. 6","lat":50.445,"lon":-104.619,"rpp":89.2,"nomadBurnMo":930,"rent1brMo":1010,"vacancyRate":3.4,"lqAi":0.88,"lqTrade":1.88,"qwiAccel":8.6,"liveOpenings":1340,"safetyScore":71,"overnightScore":86,"connectivity":90,"macroBoost":83,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Grid/Utility Lineman","Ag Equipment Diesel","Pipefitter","Warehouse Ops"]},{"id":"YWG","name":"Winnipeg-Central Hub, MB","country":"CA","region":"Canada","zone":"Prairies","subregion":"Manitoba Div. 11","lat":49.895,"lon":-97.138,"rpp":90.4,"nomadBurnMo":950,"rent1brMo":1020,"vacancyRate":3.4,"lqAi":1.08,"lqTrade":1.72,"qwiAccel":18.7,"liveOpenings":2180,"safetyScore":70,"overnightScore":82,"connectivity":92,"macroBoost":86,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Manitoba +18.7% Vacancy Surge","Class 1 Freight","Hydro Lineman","Warehouse Night-Shift"]},{"id":"YBR","name":"Brandon-Westman, MB","country":"CA","region":"Canada","zone":"Prairies","subregion":"Manitoba Div. 7","lat":49.848,"lon":-99.95,"rpp":88.4,"nomadBurnMo":900,"rent1brMo":940,"vacancyRate":3.5,"lqAi":0.68,"lqTrade":1.86,"qwiAccel":17.8,"liveOpenings":860,"safetyScore":76,"overnightScore":88,"connectivity":87,"macroBoost":82,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Ag/Heavy Diesel","Food Plant Millwright","Class 1 CDL","Overnight Caregiver"]},{"id":"YXY","name":"Whitehorse-Klondike, YT","country":"CA","region":"Canada","zone":"Prairies","subregion":"Yukon Territory","lat":60.721,"lon":-135.057,"rpp":102.4,"nomadBurnMo":1220,"rent1brMo":1480,"vacancyRate":4.1,"lqAi":0.68,"lqTrade":2.08,"qwiAccel":8.4,"liveOpenings":780,"safetyScore":78,"overnightScore":98,"connectivity":83,"macroBoost":82,"season":"May\u2013Aug Prime","channel":"AI_PROOF","topHiring":["Seasonal Mining/Placer","Wildland Fire","Heavy Diesel","Tourism/Camp Ops"]},{"id":"YZF","name":"Yellowknife-Great Slave, NT","country":"CA","region":"Canada","zone":"Prairies","subregion":"Northwest Territories","lat":62.454,"lon":-114.372,"rpp":104.2,"nomadBurnMo":1280,"rent1brMo":1580,"vacancyRate":4.0,"lqAi":0.66,"lqTrade":2.14,"qwiAccel":7.9,"liveOpenings":720,"safetyScore":75,"overnightScore":96,"connectivity":81,"macroBoost":81,"season":"Jun\u2013Aug Prime","channel":"AI_PROOF","topHiring":["FIFO Diamond Mine Trades","Bush Aviation A&P","Power Electrician","Heavy Diesel"]},{"id":"YQT","name":"Thunder Bay-Lake Superior, ON","country":"CA","region":"Canada","zone":"Prairies","subregion":"Thunder Bay District, ON","lat":48.381,"lon":-89.248,"rpp":91.8,"nomadBurnMo":960,"rent1brMo":1080,"vacancyRate":3.1,"lqAi":0.74,"lqTrade":1.82,"qwiAccel":6.8,"liveOpenings":1080,"safetyScore":73,"overnightScore":94,"connectivity":88,"macroBoost":79,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Mining/Forestry Millwright","Great Lakes Marine","Wildland Fire","Class 1 CDL"]},{"id":"YYZ","name":"Toronto-Waterloo Corridor, ON","country":"CA","region":"Canada","zone":"Central","subregion":"GTA / Waterloo, ON","lat":43.653,"lon":-79.383,"rpp":113.8,"nomadBurnMo":1360,"rent1brMo":1860,"vacancyRate":2.7,"lqAi":2.34,"lqTrade":1.38,"qwiAccel":6.8,"liveOpenings":6940,"safetyScore":79,"overnightScore":50,"connectivity":98,"macroBoost":91,"season":"May\u2013Oct Prime","channel":"AI_TECH","topHiring":["AI Security & Systems","Robotics Field Tech","Data Center Ops","Warehouse Ops"]},{"id":"YOW","name":"Ottawa-Gatineau, ON/QC","country":"CA","region":"Canada","zone":"Central","subregion":"National Capital Region","lat":45.422,"lon":-75.697,"rpp":99.8,"nomadBurnMo":1120,"rent1brMo":1460,"vacancyRate":2.9,"lqAi":1.76,"lqTrade":1.46,"qwiAccel":6.4,"liveOpenings":2720,"safetyScore":84,"overnightScore":70,"connectivity":96,"macroBoost":84,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Cybersecurity","Federal Trades","Water Operator","AI Workflow"]},{"id":"YHM","name":"Hamilton-Niagara, ON","country":"CA","region":"Canada","zone":"Central","subregion":"Hamilton/Niagara, ON","lat":43.256,"lon":-79.871,"rpp":102.4,"nomadBurnMo":1140,"rent1brMo":1480,"vacancyRate":2.9,"lqAi":1.12,"lqTrade":1.76,"qwiAccel":7.2,"liveOpenings":2240,"safetyScore":76,"overnightScore":62,"connectivity":95,"macroBoost":84,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Steel/Industrial Millwright","Port Welder","Commercial HVAC","Seasonal Niagara"]},{"id":"YXU","name":"London-SW Ontario, ON","country":"CA","region":"Canada","zone":"Central","subregion":"Middlesex/Oxford, ON","lat":42.985,"lon":-81.245,"rpp":98.6,"nomadBurnMo":1060,"rent1brMo":1380,"vacancyRate":3.0,"lqAi":1.08,"lqTrade":1.78,"qwiAccel":7.6,"liveOpenings":1920,"safetyScore":78,"overnightScore":68,"connectivity":94,"macroBoost":85,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["EV Battery Plant Trades","Commercial Electrician","Industrial Millwright","CDL-A"]},{"id":"YQG","name":"Windsor-Sarnia Belt, ON","country":"CA","region":"Canada","zone":"Central","subregion":"Essex/Lambton, ON","lat":42.315,"lon":-83.036,"rpp":96.4,"nomadBurnMo":1020,"rent1brMo":1280,"vacancyRate":3.1,"lqAi":0.96,"lqTrade":1.92,"qwiAccel":8.1,"liveOpenings":1640,"safetyScore":77,"overnightScore":66,"connectivity":93,"macroBoost":86,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["EV Gigafactory Millwright","Petrochem Pipefitter","Cross-Border Class 1","Electrician"]},{"id":"YSB","name":"Sudbury-Timmins Mining, ON","country":"CA","region":"Canada","zone":"Central","subregion":"Greater Sudbury, ON","lat":46.492,"lon":-80.993,"rpp":93.2,"nomadBurnMo":980,"rent1brMo":1180,"vacancyRate":3.4,"lqAi":0.78,"lqTrade":2.08,"qwiAccel":8.8,"liveOpenings":1420,"safetyScore":76,"overnightScore":92,"connectivity":88,"macroBoost":86,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Critical Minerals Millwright","Underground Electrician","Heavy Diesel","Welder"]},{"id":"YGK","name":"Kingston-Eastern ON","country":"CA","region":"Canada","zone":"Central","subregion":"Frontenac County, ON","lat":44.231,"lon":-76.486,"rpp":98.4,"nomadBurnMo":1060,"rent1brMo":1380,"vacancyRate":2.9,"lqAi":1.02,"lqTrade":1.62,"qwiAccel":6.4,"liveOpenings":1140,"safetyScore":83,"overnightScore":76,"connectivity":92,"macroBoost":80,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Nuclear/Grid Trades","Travel RN","Water Plant Operator","Electrician"]},{"id":"YUL","name":"Montreal-Laurentians, QC","country":"CA","region":"Canada","zone":"Central","subregion":"Greater Montreal, QC","lat":45.502,"lon":-73.567,"rpp":95.6,"nomadBurnMo":1060,"rent1brMo":1240,"vacancyRate":3.1,"lqAi":2.14,"lqTrade":1.56,"qwiAccel":7.8,"liveOpenings":4480,"safetyScore":82,"overnightScore":74,"connectivity":96,"macroBoost":90,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Hydro AI / Data Centers","Aerospace Mechanic","Quebec +5.7% Vacancies","Electrician"]},{"id":"YQB","name":"Quebec City-Charlevoix, QC","country":"CA","region":"Canada","zone":"Central","subregion":"Capitale-Nationale, QC","lat":46.814,"lon":-71.208,"rpp":92.8,"nomadBurnMo":990,"rent1brMo":1080,"vacancyRate":3.3,"lqAi":1.38,"lqTrade":1.76,"qwiAccel":8.2,"liveOpenings":2120,"safetyScore":88,"overnightScore":82,"connectivity":94,"macroBoost":85,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["Lowest Crime Major City","Industrial Millwright","Shipyard Welder","Hydro Trades"]},{"id":"YSC","name":"Sherbrooke-Trois-Rivieres, QC","country":"CA","region":"Canada","zone":"Central","subregion":"Estrie / Mauricie, QC","lat":45.404,"lon":-71.893,"rpp":90.4,"nomadBurnMo":940,"rent1brMo":980,"vacancyRate":3.4,"lqAi":1.08,"lqTrade":1.86,"qwiAccel":8.4,"liveOpenings":1340,"safetyScore":86,"overnightScore":86,"connectivity":91,"macroBoost":86,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Battery Valley Millwright","Commercial Electrician","Forestry Diesel","Caregiver"]},{"id":"YHZ","name":"Halifax-Atlantic Coast, NS","country":"CA","region":"Canada","zone":"Atlantic","subregion":"Halifax Regional, NS","lat":44.649,"lon":-63.575,"rpp":94.2,"nomadBurnMo":1020,"rent1brMo":1380,"vacancyRate":3.1,"lqAi":1.22,"lqTrade":1.76,"qwiAccel":8.2,"liveOpenings":1840,"safetyScore":83,"overnightScore":86,"connectivity":91,"macroBoost":82,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Naval Shipyard Welder","Heat-Pump HVAC","Fiber Splicer","Travel RN"]},{"id":"YQY","name":"Sydney-Cape Breton, NS","country":"CA","region":"Canada","zone":"Atlantic","subregion":"Cape Breton, NS","lat":46.136,"lon":-60.194,"rpp":89.4,"nomadBurnMo":920,"rent1brMo":1020,"vacancyRate":3.1,"lqAi":0.74,"lqTrade":1.74,"qwiAccel":6.4,"liveOpenings":820,"safetyScore":84,"overnightScore":94,"connectivity":86,"macroBoost":77,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Offshore/Marine Trades","Parks Canada Seasonal","Overnight Caregiver","Electrician"]},{"id":"YQM","name":"Moncton-Bay of Fundy, NB","country":"CA","region":"Canada","zone":"Atlantic","subregion":"Westmorland County, NB","lat":46.088,"lon":-64.778,"rpp":90.2,"nomadBurnMo":940,"rent1brMo":1060,"vacancyRate":2.8,"lqAi":1.04,"lqTrade":1.68,"qwiAccel":6.2,"liveOpenings":1180,"safetyScore":81,"overnightScore":86,"connectivity":91,"macroBoost":79,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Maritime Freight Hub","Commercial HVAC","Warehouse Ops","Remote Dispatch"]},{"id":"YSJ","name":"Saint John-Fredericton, NB","country":"CA","region":"Canada","zone":"Atlantic","subregion":"Saint John / York, NB","lat":45.273,"lon":-66.063,"rpp":90.4,"nomadBurnMo":940,"rent1brMo":1040,"vacancyRate":2.7,"lqAi":1.12,"lqTrade":1.76,"qwiAccel":5.8,"liveOpenings":1080,"safetyScore":82,"overnightScore":86,"connectivity":90,"macroBoost":78,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Refinery Pipefitter","Nuclear/Grid Electrician","Cybersecurity","Marine Diesel"]},{"id":"YYT","name":"St. John's-Avalon, NL","country":"CA","region":"Canada","zone":"Atlantic","subregion":"Avalon Peninsula, NL","lat":47.561,"lon":-52.713,"rpp":92.8,"nomadBurnMo":980,"rent1brMo":1080,"vacancyRate":3.2,"lqAi":0.92,"lqTrade":1.92,"qwiAccel":7.4,"liveOpenings":1160,"safetyScore":84,"overnightScore":92,"connectivity":88,"macroBoost":83,"season":"Jun\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Offshore Marine/Wind","Heavy Diesel","Industrial Welder","Travel RN"]},{"id":"YYG","name":"Charlottetown-PEI, PE","country":"CA","region":"Canada","zone":"Atlantic","subregion":"Queens County, PE","lat":46.238,"lon":-63.131,"rpp":91.8,"nomadBurnMo":960,"rent1brMo":1140,"vacancyRate":2.6,"lqAi":0.82,"lqTrade":1.64,"qwiAccel":5.4,"liveOpenings":740,"safetyScore":88,"overnightScore":90,"connectivity":89,"macroBoost":75,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Seasonal Coastal/Parks","Marine & Ag Diesel","Overnight Caregiver","Heat-Pump HVAC"]},{"id":"LON","name":"London-Thames Valley, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"Greater London / Reading, UK","lat":51.507,"lon":-0.128,"rpp":118.2,"nomadBurnMo":1480,"rent1brMo":2480,"vacancyRate":2.2,"lqAi":2.45,"lqTrade":1.26,"qwiAccel":5.8,"liveOpenings":8420,"safetyScore":72,"overnightScore":42,"connectivity":99,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"AI_TECH","topHiring":["AI Systems & Red-Team","Slough Data Center Ops","Commercial Electrician","Quant Finance"]},{"id":"BRS","name":"Bristol-South West, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"Bristol / Somerset, UK","lat":51.454,"lon":-2.588,"rpp":102.4,"nomadBurnMo":1180,"rent1brMo":1520,"vacancyRate":2.5,"lqAi":1.76,"lqTrade":1.72,"qwiAccel":8.2,"liveOpenings":3480,"safetyScore":81,"overnightScore":74,"connectivity":95,"macroBoost":90,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["UK Highest Emp Rate (79.2%)","Hinkley Nuclear Trades","Aerospace A&P","Robotics Field Tech"]},{"id":"MAN","name":"Manchester-Leeds Belt, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"Greater Manchester / W. Yorks","lat":53.481,"lon":-2.243,"rpp":95.6,"nomadBurnMo":1060,"rent1brMo":1280,"vacancyRate":2.2,"lqAi":1.64,"lqTrade":1.62,"qwiAccel":7.1,"liveOpenings":4240,"safetyScore":74,"overnightScore":66,"connectivity":96,"macroBoost":86,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["AI Workflow & Cyber","Commercial HVAC/Heat-Pump","Warehouse/C+E","Fiber Splicer"]},{"id":"EDI","name":"Edinburgh-Glasgow, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"Central Belt Scotland, UK","lat":55.953,"lon":-3.188,"rpp":97.4,"nomadBurnMo":1080,"rent1brMo":1340,"vacancyRate":2.3,"lqAi":1.68,"lqTrade":1.68,"qwiAccel":7.4,"liveOpenings":3120,"safetyScore":82,"overnightScore":94,"connectivity":94,"macroBoost":87,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["Scottish Right-to-Roam Camp","Offshore Wind Tech","AI Security","Marine Welder"]},{"id":"ABZ","name":"Aberdeen-Highlands, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"Aberdeenshire, UK","lat":57.15,"lon":-2.094,"rpp":94.2,"nomadBurnMo":1020,"rent1brMo":1040,"vacancyRate":2.6,"lqAi":0.92,"lqTrade":2.08,"qwiAccel":8.4,"liveOpenings":1740,"safetyScore":84,"overnightScore":96,"connectivity":89,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["North Sea Wind/Decomm","Heavy Diesel & Turbine","High-Voltage Electrician","Highlands Seasonal"]},{"id":"BFS","name":"Belfast-Northern Ireland, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"Antrim/Down, UK","lat":54.597,"lon":-5.93,"rpp":89.4,"nomadBurnMo":960,"rent1brMo":1080,"vacancyRate":2.6,"lqAi":1.62,"lqTrade":1.74,"qwiAccel":8.6,"liveOpenings":2140,"safetyScore":83,"overnightScore":82,"connectivity":94,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["UK Lowest Unemp (2.0%)","Cybersecurity Hub","Marine/Shipyard Trades","Aerospace Tech"]},{"id":"CWL","name":"Cardiff-South Wales, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"South Wales, UK","lat":51.482,"lon":-3.179,"rpp":92.2,"nomadBurnMo":990,"rent1brMo":1140,"vacancyRate":2.4,"lqAi":1.24,"lqTrade":1.74,"qwiAccel":7.8,"liveOpenings":1860,"safetyScore":81,"overnightScore":84,"connectivity":92,"macroBoost":84,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Wales Unemp Down to 3.5%","Data Center/Semiconductor","Floating Wind Trades","Travel RN"]},{"id":"BHX","name":"Birmingham-Midlands, UK","country":"GB","region":"Europe","zone":"UK_IE","subregion":"West Midlands, UK","lat":52.486,"lon":-1.89,"rpp":94.8,"nomadBurnMo":1040,"rent1brMo":1220,"vacancyRate":2.2,"lqAi":1.28,"lqTrade":1.72,"qwiAccel":6.9,"liveOpenings":3480,"safetyScore":73,"overnightScore":62,"connectivity":95,"macroBoost":84,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["HS2/Grid Construction","EV/Auto Millwright","C+E Logistics","Commercial HVAC"]},{"id":"DUB","name":"Dublin-Midlands, IE","country":"IE","region":"Europe","zone":"UK_IE","subregion":"Leinster, Ireland","lat":53.35,"lon":-6.26,"rpp":110.8,"nomadBurnMo":1260,"rent1brMo":2120,"vacancyRate":1.4,"lqAi":2.42,"lqTrade":1.56,"qwiAccel":7.4,"liveOpenings":3940,"safetyScore":80,"overnightScore":68,"connectivity":96,"macroBoost":92,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["EU Data Center Capital","AI Security","Commercial Electrician","Pipefitter"]},{"id":"ORK","name":"Cork-Galway West, IE","country":"IE","region":"Europe","zone":"UK_IE","subregion":"Munster/Connacht, Ireland","lat":51.898,"lon":-8.476,"rpp":102.4,"nomadBurnMo":1140,"rent1brMo":1740,"vacancyRate":1.5,"lqAi":1.62,"lqTrade":1.72,"qwiAccel":7.8,"liveOpenings":1960,"safetyScore":85,"overnightScore":82,"connectivity":93,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["Pharma/MedTech Millwright","Offshore Wind Tech","Commercial Electrician","AI Workflow"]},{"id":"EIN","name":"Eindhoven-Brainport, NL","country":"NL","region":"Europe","zone":"DACH_BNL","subregion":"Noord-Brabant, Netherlands","lat":51.442,"lon":5.47,"rpp":104.2,"nomadBurnMo":1180,"rent1brMo":1520,"vacancyRate":4.0,"lqAi":2.24,"lqTrade":1.88,"qwiAccel":10.8,"liveOpenings":5480,"safetyScore":87,"overnightScore":64,"connectivity":98,"macroBoost":95,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["EU #1 Vacancy Rate (4.0%)","Semiconductor/Robotics Tech","Heat-Pump HVAC","Electrician"]},{"id":"AMS","name":"Amsterdam-Schiphol Belt, NL","country":"NL","region":"Europe","zone":"DACH_BNL","subregion":"Noord-Holland, Netherlands","lat":52.368,"lon":4.904,"rpp":111.4,"nomadBurnMo":1320,"rent1brMo":1980,"vacancyRate":4.0,"lqAi":2.32,"lqTrade":1.62,"qwiAccel":9.8,"liveOpenings":6420,"safetyScore":84,"overnightScore":56,"connectivity":99,"macroBoost":94,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Data Center Ops (4.0% Vac)","Aviation/Cargo Tech","AI Security","Commercial Electrician"]},{"id":"RTM","name":"Rotterdam-Port Corridor, NL","country":"NL","region":"Europe","zone":"DACH_BNL","subregion":"Zuid-Holland, Netherlands","lat":51.924,"lon":4.478,"rpp":103.8,"nomadBurnMo":1160,"rent1brMo":1540,"vacancyRate":4.0,"lqAi":1.34,"lqTrade":2.04,"qwiAccel":10.2,"liveOpenings":4680,"safetyScore":81,"overnightScore":60,"connectivity":97,"macroBoost":93,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Europe #1 Port Logistics","Offshore Wind/Marine","Industrial Pipefitter","C+E Hazmat"]},{"id":"GRQ","name":"Groningen-Eemshaven, NL","country":"NL","region":"Europe","zone":"DACH_BNL","subregion":"Groningen, Netherlands","lat":53.219,"lon":6.567,"rpp":96.4,"nomadBurnMo":1040,"rent1brMo":1180,"vacancyRate":4.0,"lqAi":1.32,"lqTrade":1.94,"qwiAccel":10.6,"liveOpenings":1940,"safetyScore":88,"overnightScore":76,"connectivity":95,"macroBoost":93,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["Eemshaven Data Centers","Hydrogen/Wind Millwright","Grid Electrician","Solar/BESS"]},{"id":"BRU","name":"Brussels-Leuven, BE","country":"BE","region":"Europe","zone":"DACH_BNL","subregion":"Brussels / Flemish Brabant, BE","lat":50.85,"lon":4.352,"rpp":104.6,"nomadBurnMo":1180,"rent1brMo":1360,"vacancyRate":3.2,"lqAi":1.86,"lqTrade":1.62,"qwiAccel":8.1,"liveOpenings":4120,"safetyScore":76,"overnightScore":60,"connectivity":97,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["AI Governance/EU Policy","Chip/Imec Tech","Commercial HVAC","Data Center Ops"]},{"id":"ANR","name":"Antwerp-Ghent Port, BE","country":"BE","region":"Europe","zone":"DACH_BNL","subregion":"Antwerp/East Flanders, BE","lat":51.219,"lon":4.402,"rpp":101.2,"nomadBurnMo":1120,"rent1brMo":1220,"vacancyRate":3.3,"lqAi":1.24,"lqTrade":1.98,"qwiAccel":8.6,"liveOpenings":3420,"safetyScore":80,"overnightScore":66,"connectivity":96,"macroBoost":90,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Petrochem Pipefitter","Port Crane/Diesel Tech","Industrial Electrician","C+E Logistics"]},{"id":"LUX","name":"Luxembourg-Esch, LU","country":"LU","region":"Europe","zone":"DACH_BNL","subregion":"Luxembourg Grand Duchy","lat":49.612,"lon":6.132,"rpp":118.6,"nomadBurnMo":1380,"rent1brMo":1940,"vacancyRate":2.5,"lqAi":2.02,"lqTrade":1.58,"qwiAccel":7.4,"liveOpenings":2480,"safetyScore":92,"overnightScore":68,"connectivity":98,"macroBoost":90,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Free Public Transit Nationwide","AI/FinTech Risk","Commercial Electrician","Cross-Border Trades"]},{"id":"MUC","name":"Munich-Bavaria Hub, DE","country":"DE","region":"Europe","zone":"DACH_BNL","subregion":"Bavaria (DE21), Germany","lat":48.135,"lon":11.582,"rpp":108.4,"nomadBurnMo":1240,"rent1brMo":1640,"vacancyRate":2.3,"lqAi":2.24,"lqTrade":1.74,"qwiAccel":7.9,"liveOpenings":6520,"safetyScore":88,"overnightScore":76,"connectivity":95,"macroBoost":91,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Robotics Field Tech","Electrician (Ausbildung)","ML Systems","Heat-Pump HVAC"]},{"id":"FRA","name":"Frankfurt Rhine-Main, DE","country":"DE","region":"Europe","zone":"DACH_BNL","subregion":"Hesse (DE71), Germany","lat":50.111,"lon":8.682,"rpp":103.6,"nomadBurnMo":1160,"rent1brMo":1390,"vacancyRate":2.3,"lqAi":1.88,"lqTrade":1.68,"qwiAccel":9.4,"liveOpenings":5640,"safetyScore":82,"overnightScore":70,"connectivity":97,"macroBoost":95,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["EU #1 Data Center Power Hub","C+E Freight Driver","Commercial Electrician","AI Security"]},{"id":"BER","name":"Berlin-Brandenburg, DE","country":"DE","region":"Europe","zone":"DACH_BNL","subregion":"Berlin / Brandenburg, DE","lat":52.52,"lon":13.405,"rpp":99.8,"nomadBurnMo":1120,"rent1brMo":1420,"vacancyRate":2.3,"lqAi":2.12,"lqTrade":1.54,"qwiAccel":7.6,"liveOpenings":5480,"safetyScore":79,"overnightScore":74,"connectivity":96,"macroBoost":88,"season":"May\u2013Oct Prime","channel":"DUAL","topHiring":["EV Gigafactory Millwright","AI Workflow/Startups","Solar/Heat-Pump","Fiber Splicer"]},{"id":"HAM","name":"Hamburg-North Sea, DE","country":"DE","region":"Europe","zone":"DACH_BNL","subregion":"Hamburg / Schleswig, DE","lat":53.551,"lon":9.994,"rpp":102.6,"nomadBurnMo":1150,"rent1brMo":1380,"vacancyRate":2.4,"lqAi":1.54,"lqTrade":1.86,"qwiAccel":8.2,"liveOpenings":4120,"safetyScore":83,"overnightScore":76,"connectivity":96,"macroBoost":89,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Airbus/Aerospace Tech","Offshore Wind/Marine","Port C+E Logistics","Grid Lineman"]},{"id":"STR","name":"Stuttgart-Karlsruhe, DE","country":"DE","region":"Europe","zone":"DACH_BNL","subregion":"Baden-Wurttemberg, DE","lat":48.776,"lon":9.183,"rpp":103.2,"nomadBurnMo":1140,"rent1brMo":1340,"vacancyRate":2.4,"lqAi":1.82,"lqTrade":1.88,"qwiAccel":7.6,"liveOpenings":4320,"safetyScore":87,"overnightScore":78,"connectivity":95,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Industrial Robotics/PLC","Precision Millwright","Heat-Pump HVAC","AI Engineering"]},{"id":"DRS","name":"Dresden-Leipzig Silicon Saxony, DE","country":"DE","region":"Europe","zone":"DACH_BNL","subregion":"Saxony (DED2), Germany","lat":51.05,"lon":13.737,"rpp":93.4,"nomadBurnMo":980,"rent1brMo":980,"vacancyRate":2.4,"lqAi":1.76,"lqTrade":1.84,"qwiAccel":10.4,"liveOpenings":3120,"safetyScore":85,"overnightScore":82,"connectivity":94,"macroBoost":93,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["EU Chip Fab Capital","Cleanroom Pipefitter","Commercial Electrician","Robotics Field Tech"]},{"id":"DUS","name":"Dusseldorf-Ruhr Belt, DE","country":"DE","region":"Europe","zone":"DACH_BNL","subregion":"North Rhine-Westphalia, DE","lat":51.228,"lon":6.773,"rpp":99.4,"nomadBurnMo":1090,"rent1brMo":1180,"vacancyRate":2.3,"lqAi":1.42,"lqTrade":1.76,"qwiAccel":7.4,"liveOpenings":5180,"safetyScore":80,"overnightScore":72,"connectivity":96,"macroBoost":86,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Industrial Millwright","Grid/Energy Transition","Warehouse/C+E","Commercial HVAC"]},{"id":"VIE","name":"Vienna-Lower Austria, AT","country":"AT","region":"Europe","zone":"DACH_BNL","subregion":"Vienna (AT13), Austria","lat":48.208,"lon":16.374,"rpp":101.8,"nomadBurnMo":1140,"rent1brMo":1180,"vacancyRate":2.8,"lqAi":1.58,"lqTrade":1.78,"qwiAccel":8.4,"liveOpenings":3780,"safetyScore":89,"overnightScore":72,"connectivity":96,"macroBoost":87,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["2.8% High Vacancy Rate","Industrial Millwright","HVAC/Solar","AI Security"]},{"id":"GRZ","name":"Graz-Linz Industrial, AT","country":"AT","region":"Europe","zone":"DACH_BNL","subregion":"Styria / Upper Austria, AT","lat":47.071,"lon":15.439,"rpp":97.6,"nomadBurnMo":1040,"rent1brMo":1040,"vacancyRate":2.9,"lqAi":1.38,"lqTrade":1.94,"qwiAccel":8.6,"liveOpenings":2480,"safetyScore":90,"overnightScore":78,"connectivity":94,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Mechatronics/PLC Tech","Alpine/Solar Trades","Steel/Auto Millwright","Electrician"]},{"id":"INN","name":"Innsbruck-Tyrol Alps, AT","country":"AT","region":"Europe","zone":"DACH_BNL","subregion":"Tyrol (AT33), Austria","lat":47.269,"lon":11.404,"rpp":102.4,"nomadBurnMo":1120,"rent1brMo":1260,"vacancyRate":3.1,"lqAi":0.92,"lqTrade":1.96,"qwiAccel":8.2,"liveOpenings":1640,"safetyScore":92,"overnightScore":82,"connectivity":92,"macroBoost":83,"season":"Year-Round","channel":"AI_PROOF","topHiring":["Dual Winter/Summer Seasonal","Alpine Lift/Cable Tech","Hydro Electrician","Hospitality/Maintenance"]},{"id":"ZRH","name":"Zurich-Basel Belt, CH","country":"CH","region":"Europe","zone":"DACH_BNL","subregion":"Zurich / Basel, Switzerland","lat":47.377,"lon":8.542,"rpp":128.4,"nomadBurnMo":1520,"rent1brMo":2380,"vacancyRate":1.6,"lqAi":2.38,"lqTrade":1.66,"qwiAccel":6.8,"liveOpenings":4120,"safetyScore":93,"overnightScore":66,"connectivity":98,"macroBoost":90,"season":"May\u2013Oct Prime","channel":"AI_TECH","topHiring":["Top European Wages","ML Systems","Precision Millwright","Pharma/Clinical RN"]},{"id":"OSL","name":"Oslo-Eastern Norway, NO","country":"NO","region":"Europe","zone":"Nordics","subregion":"Oslo / Viken, Norway","lat":59.914,"lon":10.752,"rpp":114.6,"nomadBurnMo":1340,"rent1brMo":1580,"vacancyRate":2.6,"lqAi":1.56,"lqTrade":1.88,"qwiAccel":8.8,"liveOpenings":3120,"safetyScore":91,"overnightScore":98,"connectivity":96,"macroBoost":89,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["Allemannsretten Free Camp","Hydro/Grid Electrician","Data Center Ops","Travel RN"]},{"id":"SVG","name":"Stavanger-Bergen West, NO","country":"NO","region":"Europe","zone":"Nordics","subregion":"Rogaland / Vestland, NO","lat":58.97,"lon":5.733,"rpp":111.8,"nomadBurnMo":1280,"rent1brMo":1420,"vacancyRate":2.7,"lqAi":1.12,"lqTrade":2.08,"qwiAccel":9.2,"liveOpenings":2380,"safetyScore":92,"overnightScore":98,"connectivity":94,"macroBoost":90,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Offshore Wind/Marine","Subsea Robotics Tech","Industrial Welder","Heavy Diesel"]},{"id":"TRD","name":"Trondheim-Narvik North, NO","country":"NO","region":"Europe","zone":"Nordics","subregion":"Trondelag / Nordland, NO","lat":63.43,"lon":10.395,"rpp":107.4,"nomadBurnMo":1220,"rent1brMo":1320,"vacancyRate":2.8,"lqAi":1.38,"lqTrade":1.96,"qwiAccel":9.4,"liveOpenings":1680,"safetyScore":93,"overnightScore":98,"connectivity":93,"macroBoost":91,"season":"Jun\u2013Aug Prime","channel":"DUAL","topHiring":["Green Hydro AI Data Centers","Marine Diesel","Grid Lineman","Robotics Tech"]},{"id":"STO","name":"Stockholm-Uppsala, SE","country":"SE","region":"Europe","zone":"Nordics","subregion":"Stockholm County, SE","lat":59.329,"lon":18.069,"rpp":105.6,"nomadBurnMo":1220,"rent1brMo":1480,"vacancyRate":1.9,"lqAi":2.32,"lqTrade":1.54,"qwiAccel":7.6,"liveOpenings":4480,"safetyScore":82,"overnightScore":94,"connectivity":98,"macroBoost":90,"season":"May\u2013Sep Prime","channel":"AI_TECH","topHiring":["Allemansratten Free Camp","AI Systems & Cyber","Commercial Electrician","Data Center Ops"]},{"id":"GOT","name":"Gothenburg-West Sweden, SE","country":"SE","region":"Europe","zone":"Nordics","subregion":"Vastra Gotaland, Sweden","lat":57.709,"lon":11.975,"rpp":100.6,"nomadBurnMo":1120,"rent1brMo":1220,"vacancyRate":1.9,"lqAi":1.68,"lqTrade":1.82,"qwiAccel":7.8,"liveOpenings":2840,"safetyScore":84,"overnightScore":96,"connectivity":97,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["EV/Battery Robotics Tech","Port/Marine Diesel","Wind/Forestry","Data Center Ops"]},{"id":"LLA","name":"Lulea-Northern Green Steel, SE","country":"SE","region":"Europe","zone":"Nordics","subregion":"Norrbotten, Sweden","lat":65.585,"lon":22.157,"rpp":96.4,"nomadBurnMo":1060,"rent1brMo":1040,"vacancyRate":2.4,"lqAi":1.32,"lqTrade":2.14,"qwiAccel":10.8,"liveOpenings":1480,"safetyScore":90,"overnightScore":98,"connectivity":93,"macroBoost":94,"season":"Jun\u2013Aug Prime","channel":"DUAL","topHiring":["Arctic AI Data Centers","Green Steel Millwright","High-Voltage Electrician","Heavy Diesel"]},{"id":"CPH","name":"Copenhagen-Malmo, DK/SE","country":"DK","region":"Europe","zone":"Nordics","subregion":"Oresund Region, DK/SE","lat":55.676,"lon":12.568,"rpp":111.2,"nomadBurnMo":1280,"rent1brMo":1620,"vacancyRate":2.1,"lqAi":1.96,"lqTrade":1.68,"qwiAccel":7.8,"liveOpenings":3580,"safetyScore":88,"overnightScore":82,"connectivity":98,"macroBoost":90,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["Wind Turbine Tech","Pharma/Data Center Ops","AI Workflow","Electrician"]},{"id":"AAR","name":"Aarhus-Esbjerg Wind, DK","country":"DK","region":"Europe","zone":"Nordics","subregion":"Jutland, Denmark","lat":56.163,"lon":10.204,"rpp":104.2,"nomadBurnMo":1160,"rent1brMo":1280,"vacancyRate":2.2,"lqAi":1.38,"lqTrade":1.94,"qwiAccel":8.4,"liveOpenings":2120,"safetyScore":91,"overnightScore":86,"connectivity":96,"macroBoost":90,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["EU Offshore Wind Capital","Marine Diesel","Industrial Electrician","Robotics Tech"]},{"id":"HEL","name":"Helsinki-Espoo, FI","country":"FI","region":"Europe","zone":"Nordics","subregion":"Uusimaa, Finland","lat":60.169,"lon":24.938,"rpp":103.8,"nomadBurnMo":1160,"rent1brMo":1320,"vacancyRate":1.6,"lqAi":2.14,"lqTrade":1.58,"qwiAccel":6.8,"liveOpenings":2960,"safetyScore":91,"overnightScore":96,"connectivity":98,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"AI_TECH","topHiring":["Everyman's Right Free Camp","AI/Quantum Systems","Data Center Ops","Marine/Icebreaker Tech"]},{"id":"TMP","name":"Tampere-Oulu Tech & Hydro, FI","country":"FI","region":"Europe","zone":"Nordics","subregion":"Pirkanmaa / N. Ostrobothnia","lat":61.498,"lon":23.761,"rpp":97.4,"nomadBurnMo":1040,"rent1brMo":1020,"vacancyRate":1.7,"lqAi":1.72,"lqTrade":1.76,"qwiAccel":7.6,"liveOpenings":1780,"safetyScore":92,"overnightScore":98,"connectivity":96,"macroBoost":88,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["Arctic Data Center Ops","Automation/PLC Tech","Forestry Millwright","Fiber Splicer"]},{"id":"GVA","name":"Geneva-Lausanne Arc, CH","country":"CH","region":"Europe","zone":"DACH_BNL","subregion":"Geneva / Vaud, Switzerland","lat":46.204,"lon":6.143,"rpp":126.8,"nomadBurnMo":1490,"rent1brMo":2290,"vacancyRate":1.6,"lqAi":2.04,"lqTrade":1.58,"qwiAccel":6.4,"liveOpenings":2680,"safetyScore":91,"overnightScore":68,"connectivity":98,"macroBoost":88,"season":"May\u2013Oct Prime","channel":"AI_TECH","topHiring":["AI Governance/Intl Orgs","Precision Robotics","Commercial HVAC","Travel RN"]},{"id":"PAR","name":"Paris-Saclay / Ile-de-France, FR","country":"FR","region":"Europe","zone":"West_South","subregion":"Ile-de-France, France","lat":48.857,"lon":2.352,"rpp":110.2,"nomadBurnMo":1320,"rent1brMo":1860,"vacancyRate":1.8,"lqAi":2.26,"lqTrade":1.42,"qwiAccel":6.8,"liveOpenings":7240,"safetyScore":70,"overnightScore":58,"connectivity":97,"macroBoost":89,"season":"Apr\u2013Oct Prime","channel":"AI_TECH","topHiring":["EU AI Frontier Hub","Data Center Critical Ops","Rail/Grid Electrician","AI Security"]},{"id":"LYS","name":"Lyon-Grenoble Alps, FR","country":"FR","region":"Europe","zone":"West_South","subregion":"Auvergne-Rhone-Alpes, FR","lat":45.764,"lon":4.836,"rpp":98.6,"nomadBurnMo":1080,"rent1brMo":1180,"vacancyRate":2.0,"lqAi":1.68,"lqTrade":1.76,"qwiAccel":7.6,"liveOpenings":3480,"safetyScore":79,"overnightScore":84,"connectivity":95,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Semiconductor/Energy Tech","Nuclear/Hydro Trades","Alpine Seasonal","Industrial Millwright"]},{"id":"TLS","name":"Toulouse-Bordeaux Aero, FR","country":"FR","region":"Europe","zone":"West_South","subregion":"Occitanie / Nouvelle-Aquitaine","lat":43.605,"lon":1.444,"rpp":96.8,"nomadBurnMo":1040,"rent1brMo":1120,"vacancyRate":2.0,"lqAi":1.54,"lqTrade":1.82,"qwiAccel":7.4,"liveOpenings":2960,"safetyScore":80,"overnightScore":86,"connectivity":94,"macroBoost":86,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Airbus Aerospace A&P","Solar/Ag Seasonal","Robotics Field Tech","Electrician"]},{"id":"MRS","name":"Marseille-Nice Coastal, FR","country":"FR","region":"Europe","zone":"West_South","subregion":"Provence-Alpes-Cote d'Azur","lat":43.297,"lon":5.37,"rpp":99.4,"nomadBurnMo":1100,"rent1brMo":1240,"vacancyRate":1.9,"lqAi":1.34,"lqTrade":1.68,"qwiAccel":7.2,"liveOpenings":2840,"safetyScore":72,"overnightScore":78,"connectivity":95,"macroBoost":86,"season":"Oct\u2013May Prime","channel":"DUAL","topHiring":["Subsea Cable Data Centers","Marine/Yacht Diesel","Solar PV Crew","Commercial HVAC"]},{"id":"NTE","name":"Nantes-Brittany Atlantic, FR","country":"FR","region":"Europe","zone":"West_South","subregion":"Pays de la Loire, France","lat":47.218,"lon":-1.554,"rpp":95.4,"nomadBurnMo":1020,"rent1brMo":1080,"vacancyRate":2.0,"lqAi":1.26,"lqTrade":1.78,"qwiAccel":7.2,"liveOpenings":2140,"safetyScore":83,"overnightScore":88,"connectivity":94,"macroBoost":84,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Shipyard/Offshore Wind","Ag/Food Millwright","Heat-Pump HVAC","Fiber Splicer"]},{"id":"MAD","name":"Madrid-Aragon Data Belt, ES","country":"ES","region":"Europe","zone":"West_South","subregion":"Madrid / Zaragoza, Spain","lat":40.417,"lon":-3.704,"rpp":88.6,"nomadBurnMo":960,"rent1brMo":1360,"vacancyRate":1.1,"lqAi":1.74,"lqTrade":1.46,"qwiAccel":7.8,"liveOpenings":4420,"safetyScore":84,"overnightScore":78,"connectivity":97,"macroBoost":89,"season":"Oct\u2013May Prime","channel":"DUAL","topHiring":["Aragon Hyperscale Data Centers","Utility Solar/BESS","Remote AI Workflow","Commercial Electrician"]},{"id":"BCN","name":"Barcelona-Catalonia, ES","country":"ES","region":"Europe","zone":"West_South","subregion":"Catalonia, Spain","lat":41.387,"lon":2.17,"rpp":91.4,"nomadBurnMo":1020,"rent1brMo":1480,"vacancyRate":1.0,"lqAi":1.82,"lqTrade":1.44,"qwiAccel":7.2,"liveOpenings":4180,"safetyScore":77,"overnightScore":74,"connectivity":97,"macroBoost":86,"season":"Oct\u2013May Prime","channel":"AI_TECH","topHiring":["Remote AI / Supercomputing","Port/Marine Diesel","Robotics Field Tech","Solar Installer"]},{"id":"VLC","name":"Valencia-Malaga Sunbelt, ES","country":"ES","region":"Europe","zone":"West_South","subregion":"Valencia / Andalusia, Spain","lat":39.47,"lon":-0.376,"rpp":80.2,"nomadBurnMo":860,"rent1brMo":1080,"vacancyRate":0.9,"lqAi":1.34,"lqTrade":1.32,"qwiAccel":6.4,"liveOpenings":2280,"safetyScore":83,"overnightScore":88,"connectivity":96,"macroBoost":81,"season":"Oct\u2013May Prime","channel":"AI_TECH","topHiring":["Remote AI Workflow","Utility Solar Crew","Remote Dispatch","Winter Van-Life Hub"]},{"id":"BIO","name":"Bilbao-Basque Industrial, ES","country":"ES","region":"Europe","zone":"West_South","subregion":"Basque Country, Spain","lat":43.263,"lon":-2.935,"rpp":89.4,"nomadBurnMo":940,"rent1brMo":1180,"vacancyRate":1.2,"lqAi":1.28,"lqTrade":1.82,"qwiAccel":7.4,"liveOpenings":1740,"safetyScore":88,"overnightScore":84,"connectivity":95,"macroBoost":85,"season":"May\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Wind & Grid Manufacturing","CNC/Industrial Millwright","Port Marine Trades","Electrician"]},{"id":"LIS","name":"Lisbon-Porto Atlantic, PT","country":"PT","region":"Europe","zone":"West_South","subregion":"Lisbon / Norte, Portugal","lat":38.722,"lon":-9.139,"rpp":81.4,"nomadBurnMo":890,"rent1brMo":1280,"vacancyRate":1.2,"lqAi":1.58,"lqTrade":1.38,"qwiAccel":7.2,"liveOpenings":2840,"safetyScore":87,"overnightScore":86,"connectivity":96,"macroBoost":84,"season":"Oct\u2013May Prime","channel":"AI_TECH","topHiring":["Sines Subsea Data Centers","Remote AI & Cyber","Utility Solar Crew","Marine/Coastal Seasonal"]},{"id":"MIL","name":"Milan-Lombardy Belt, IT","country":"IT","region":"Europe","zone":"West_South","subregion":"Lombardy (ITC4), Italy","lat":45.464,"lon":9.19,"rpp":98.6,"nomadBurnMo":1120,"rent1brMo":1520,"vacancyRate":1.7,"lqAi":1.68,"lqTrade":1.74,"qwiAccel":7.6,"liveOpenings":5120,"safetyScore":78,"overnightScore":68,"connectivity":96,"macroBoost":89,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Italy Data Center Core","Industrial Robotics/PLC","Commercial HVAC","AI Systems"]},{"id":"BLQ","name":"Bologna-Veneto Motor Valley, IT","country":"IT","region":"Europe","zone":"West_South","subregion":"Emilia-Romagna / Veneto, IT","lat":44.495,"lon":11.343,"rpp":94.2,"nomadBurnMo":1020,"rent1brMo":1180,"vacancyRate":1.8,"lqAi":1.34,"lqTrade":1.88,"qwiAccel":7.8,"liveOpenings":3180,"safetyScore":84,"overnightScore":78,"connectivity":94,"macroBoost":86,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Packaging/Auto Robotics","Industrial Millwright","Heat-Pump HVAC","C+E Logistics"]},{"id":"TRN","name":"Turin-Genoa NW Italy, IT","country":"IT","region":"Europe","zone":"West_South","subregion":"Piedmont / Liguria, Italy","lat":45.07,"lon":7.687,"rpp":91.8,"nomadBurnMo":980,"rent1brMo":1040,"vacancyRate":1.6,"lqAi":1.32,"lqTrade":1.74,"qwiAccel":6.8,"liveOpenings":2340,"safetyScore":80,"overnightScore":80,"connectivity":94,"macroBoost":83,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Aerospace/EV Millwright","Port/Marine Diesel","Fiber Splicer","Remote AI Workflow"]},{"id":"ATH","name":"Athens-Thessaloniki, GR","country":"GR","region":"Europe","zone":"West_South","subregion":"Attica / Central Macedonia, GR","lat":37.984,"lon":23.728,"rpp":76.4,"nomadBurnMo":840,"rent1brMo":920,"vacancyRate":1.5,"lqAi":1.18,"lqTrade":1.52,"qwiAccel":7.2,"liveOpenings":2140,"safetyScore":81,"overnightScore":86,"connectivity":94,"macroBoost":82,"season":"Oct\u2013May Prime","channel":"AI_PROOF","topHiring":["Utility Solar & Grid","Maritime/Yacht Diesel","Data Center Buildout","Remote AI Workflow"]},{"id":"WAW","name":"Warsaw-Central Tech, PL","country":"PL","region":"Europe","zone":"Central_East","subregion":"Mazowieckie, Poland","lat":52.23,"lon":21.012,"rpp":78.4,"nomadBurnMo":840,"rent1brMo":1140,"vacancyRate":0.9,"lqAi":1.94,"lqTrade":1.52,"qwiAccel":8.4,"liveOpenings":3860,"safetyScore":87,"overnightScore":80,"connectivity":97,"macroBoost":90,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["AI Security & Remote Tech","Data Center Critical Ops","C+E Freight Hub","Robotics Field Tech"]},{"id":"KRK","name":"Krakow-Wroclaw Tech Belt, PL","country":"PL","region":"Europe","zone":"Central_East","subregion":"Malopolskie / Dolnoslaskie, PL","lat":50.065,"lon":19.945,"rpp":75.8,"nomadBurnMo":800,"rent1brMo":1020,"vacancyRate":0.8,"lqAi":1.88,"lqTrade":1.64,"qwiAccel":8.2,"liveOpenings":3120,"safetyScore":88,"overnightScore":84,"connectivity":96,"macroBoost":88,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Remote AI Workflow","EV/Battery Millwright","Commercial HVAC","Fiber Splicer"]},{"id":"GDN","name":"Gdansk-Tri-City Baltic, PL","country":"PL","region":"Europe","zone":"Central_East","subregion":"Pomorskie, Poland","lat":54.352,"lon":18.647,"rpp":76.2,"nomadBurnMo":810,"rent1brMo":1040,"vacancyRate":0.9,"lqAi":1.34,"lqTrade":1.84,"qwiAccel":8.8,"liveOpenings":1860,"safetyScore":89,"overnightScore":86,"connectivity":95,"macroBoost":89,"season":"May\u2013Sep Prime","channel":"AI_PROOF","topHiring":["Baltic Offshore Wind","Shipyard/Marine Welder","Port CDL/Logistics","Electrician"]},{"id":"PRG","name":"Prague-Brno Tech & Mfg, CZ","country":"CZ","region":"Europe","zone":"Central_East","subregion":"Prague / South Moravia, CZ","lat":50.076,"lon":14.438,"rpp":86.4,"nomadBurnMo":940,"rent1brMo":1240,"vacancyRate":1.6,"lqAi":1.82,"lqTrade":1.76,"qwiAccel":7.6,"liveOpenings":3480,"safetyScore":90,"overnightScore":82,"connectivity":96,"macroBoost":87,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["Microscopy/Robotics Tech","AI Security","Industrial Millwright","Commercial Electrician"]},{"id":"LJU","name":"Ljubljana-Alps, SI","country":"SI","region":"Europe","zone":"Central_East","subregion":"Osrednjeslovenska, Slovenia","lat":46.057,"lon":14.506,"rpp":82.4,"nomadBurnMo":880,"rent1brMo":980,"vacancyRate":2.5,"lqAi":1.24,"lqTrade":1.76,"qwiAccel":8.8,"liveOpenings":1620,"safetyScore":91,"overnightScore":84,"connectivity":94,"macroBoost":84,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["EU Top Vacancy Gain (+0.3pp)","Industrial Millwright","Solar/Heat-Pump","C+E Logistics"]},{"id":"ZAG","name":"Zagreb-Split Adriatic, HR","country":"HR","region":"Europe","zone":"Central_East","subregion":"Central / Dalmatia, Croatia","lat":45.815,"lon":15.982,"rpp":77.6,"nomadBurnMo":840,"rent1brMo":960,"vacancyRate":1.4,"lqAi":1.18,"lqTrade":1.62,"qwiAccel":7.6,"liveOpenings":1740,"safetyScore":90,"overnightScore":84,"connectivity":95,"macroBoost":82,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Marine/Yacht Diesel","Coastal Seasonal Crew","Solar/HVAC","Remote AI Workflow"]},{"id":"TLL","name":"Tallinn-Tartu Digital, EE","country":"EE","region":"Europe","zone":"Central_East","subregion":"Harju County, Estonia","lat":59.437,"lon":24.754,"rpp":84.2,"nomadBurnMo":920,"rent1brMo":1040,"vacancyRate":1.8,"lqAi":2.12,"lqTrade":1.56,"qwiAccel":7.8,"liveOpenings":1480,"safetyScore":90,"overnightScore":92,"connectivity":98,"macroBoost":87,"season":"May\u2013Sep Prime","channel":"AI_TECH","topHiring":["EU Digital Nomad/e-Residency","AI Security & Workflow","Grid/Wind Trades","Marine Tech"]},{"id":"RIX","name":"Riga-Baltic Corridor, LV","country":"LV","region":"Europe","zone":"Central_East","subregion":"Riga Region, Latvia","lat":56.949,"lon":24.105,"rpp":78.6,"nomadBurnMo":840,"rent1brMo":880,"vacancyRate":2.1,"lqAi":1.34,"lqTrade":1.68,"qwiAccel":7.6,"liveOpenings":1240,"safetyScore":85,"overnightScore":90,"connectivity":96,"macroBoost":83,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["EU Vacancy Rise (+0.1pp)","Rail Baltica Construction","Fiber/Telecom","Remote AI Workflow"]},{"id":"VNO","name":"Vilnius-Kaunas Tech, LT","country":"LT","region":"Europe","zone":"Central_East","subregion":"Vilnius / Kaunas, Lithuania","lat":54.687,"lon":25.28,"rpp":79.8,"nomadBurnMo":860,"rent1brMo":940,"vacancyRate":1.9,"lqAi":1.76,"lqTrade":1.68,"qwiAccel":8.2,"liveOpenings":1680,"safetyScore":87,"overnightScore":90,"connectivity":97,"macroBoost":86,"season":"May\u2013Sep Prime","channel":"DUAL","topHiring":["FinTech/AI Security","Laser/Optics Robotics","Commercial Electrician","C+E Logistics"]},{"id":"BUD","name":"Budapest-Gyor Belt, HU","country":"HU","region":"Europe","zone":"Central_East","subregion":"Central / NW Hungary","lat":47.498,"lon":19.04,"rpp":74.8,"nomadBurnMo":790,"rent1brMo":920,"vacancyRate":1.6,"lqAi":1.46,"lqTrade":1.78,"qwiAccel":7.4,"liveOpenings":2640,"safetyScore":85,"overnightScore":80,"connectivity":96,"macroBoost":85,"season":"Apr\u2013Oct Prime","channel":"DUAL","topHiring":["EV/Battery Millwright","Industrial Electrician","Remote AI Workflow","C+E Freight"]},{"id":"BTS","name":"Bratislava-Kosice, SK","country":"SK","region":"Europe","zone":"Central_East","subregion":"Bratislava / Eastern SK","lat":48.149,"lon":17.108,"rpp":80.4,"nomadBurnMo":860,"rent1brMo":960,"vacancyRate":1.0,"lqAi":1.34,"lqTrade":1.82,"qwiAccel":7.1,"liveOpenings":1640,"safetyScore":87,"overnightScore":82,"connectivity":95,"macroBoost":83,"season":"Apr\u2013Oct Prime","channel":"AI_PROOF","topHiring":["Auto/Robotics Plant Tech","Vienna Cross-Border Commute","Industrial Welder","Electrician"]},{"id":"OTP","name":"Bucharest-Cluj Tech, RO","country":"RO","region":"Europe","zone":"Central_East","subregion":"Bucharest / Cluj, Romania","lat":44.427,"lon":26.103,"rpp":70.4,"nomadBurnMo":740,"rent1brMo":820,"vacancyRate":0.6,"lqAi":1.72,"lqTrade":1.48,"qwiAccel":7.4,"liveOpenings":2480,"safetyScore":84,"overnightScore":86,"connectivity":97,"macroBoost":84,"season":"Apr\u2013Oct Prime","channel":"AI_TECH","topHiring":["Lowest Cost High-Speed Fiber","Remote AI & Cyber","Solar/Grid Buildout","Auto Millwright"]}];

const RATE_BUCKETS = new Map();

function checkRateLimit(ip, limit = 25, windowMs = 60000) {
  const now = Date.now();
  const key = ip || "anon";
  const rec = RATE_BUCKETS.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > rec.resetAt) { rec.count = 0; rec.resetAt = now + windowMs; }
  rec.count += 1;
  RATE_BUCKETS.set(key, rec);
  if (RATE_BUCKETS.size > 2000) {
    for (const [k, v] of RATE_BUCKETS) if (now > v.resetAt) RATE_BUCKETS.delete(k);
  }
  return rec.count <= limit;
}

function getAllowedOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  if (!origin) return "*";
  try {
    const h = new URL(origin).hostname.toLowerCase();
    if (h === "priovex.app" || h.endsWith(".priovex.app") || h === "localhost" || h === "127.0.0.1") {
      return origin;
    }
  } catch (_) {}
  return "";
}

function jsonResponse(data, request, status = 200) {
  const allowOrigin = getAllowedOrigin(request);
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "public, max-age=60",
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
  };
  if (allowOrigin) {
    headers["access-control-allow-origin"] = allowOrigin;
    headers["access-control-allow-methods"] = "GET, POST, OPTIONS";
    headers["access-control-allow-headers"] = "Content-Type, Authorization";
    headers["vary"] = "Origin";
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function stripHtml(str) {
  return String(str || "")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchJsonSafe(url, options = {}, timeoutMs = 7000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal });
    if (!res.ok) return { ok: false, status: res.status, data: null };
    return { ok: true, status: res.status, data: await res.json() };
  } catch (err) {
    return { ok: false, status: 0, data: null, error: String(err && err.message ? err.message : err) };
  } finally {
    clearTimeout(timer);
  }
}

// ==============================================================================
// SHARED NEON SERVERLESS POSTGRES (HTTPS /sql + STRICT SSRF GUARD)
// ==============================================================================
function parseNeonEndpoint(databaseUrl) {
  if (!databaseUrl || typeof databaseUrl !== "string") return null;
  const trimmed = databaseUrl.trim();
  if (!/^postgres(ql)?:\/\//i.test(trimmed)) return null;
  let u;
  try { u = new URL(trimmed.replace(/^postgres(ql)?:\/\//i, "https://")); } catch (_) { return null; }
  const host = (u.hostname || "").toLowerCase();
  if (
    !host || host === "localhost" || host.startsWith("127.") || host.startsWith("10.") ||
    host.startsWith("192.168.") || host.startsWith("169.254.") || /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
    !(host.endsWith(".neon.tech") || host.endsWith(".neon.build"))
  ) {
    return null;
  }
  return { endpoint: `https://${host}/sql`, connectionString: trimmed, host };
}

async function neonQuery(env, query, params = []) {
  const cfg = parseNeonEndpoint(env && env.DATABASE_URL);
  if (!cfg) return { ok: false, skipped: true, rows: [] };
  try {
    const res = await fetch(cfg.endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", "neon-connection-string": cfg.connectionString },
      body: JSON.stringify({ query, params }),
    });
    if (!res.ok) return { ok: false, status: res.status, rows: [] };
    const payload = await res.json();
    return { ok: true, rows: Array.isArray(payload.rows) ? payload.rows : [] };
  } catch (_) {
    return { ok: false, rows: [] };
  }
}

const D1_DDL = [
  `CREATE TABLE IF NOT EXISTS pit_observations_v1 (
    app_id TEXT NOT NULL, series_key TEXT NOT NULL, observation_date TEXT NOT NULL,
    ingested_at TEXT NOT NULL, value REAL NOT NULL, z_score REAL, source TEXT NOT NULL, payload_json TEXT,
    PRIMARY KEY (app_id, series_key, observation_date)
  )`,
  `CREATE TABLE IF NOT EXISTS signal_audit_log_v1 (
    signal_id TEXT PRIMARY KEY, app_id TEXT NOT NULL, entity_id TEXT NOT NULL, created_at TEXT NOT NULL,
    horizon_days INTEGER NOT NULL, composite_score REAL NOT NULL, factor_scores_json TEXT NOT NULL,
    baseline_metric REAL, graded_at TEXT, outcome_metric REAL, outcome_alpha REAL
  )`,
  `CREATE TABLE IF NOT EXISTS learned_factor_weights_v1 (
    app_id TEXT NOT NULL, model_id TEXT NOT NULL, updated_at TEXT NOT NULL, sample_count INTEGER NOT NULL,
    factor_ic_json TEXT NOT NULL, active_weights_json TEXT NOT NULL, prior_weights_json TEXT NOT NULL,
    PRIMARY KEY (app_id, model_id)
  )`,
  `CREATE TABLE IF NOT EXISTS wq_live_jobs_v1 (
    job_id TEXT PRIMARY KEY, source TEXT NOT NULL, title TEXT NOT NULL, employer TEXT, metro_id TEXT,
    region_code TEXT, location_text TEXT, soc_code TEXT, work_mode TEXT, min_pay REAL, max_pay REAL,
    url TEXT, posted_at TEXT, ingested_at TEXT NOT NULL, dedupe_key TEXT
  )`,
];

let schemaReady = false;
async function ensureSchemas(env) {
  if (schemaReady) return;
  if (env && env.DB) {
    for (const s of D1_DDL) { try { await env.DB.prepare(s).run(); } catch (_) {} }
    try { await env.DB.prepare(`ALTER TABLE wq_live_jobs_v1 ADD COLUMN region_code TEXT`).run(); } catch (_) {}
    try { await env.DB.prepare(`ALTER TABLE wq_live_jobs_v1 ADD COLUMN dedupe_key TEXT`).run(); } catch (_) {}
  }
  if (env && env.DATABASE_URL) {
    await neonQuery(env, `CREATE TABLE IF NOT EXISTS pit_observations_v1 (app_id TEXT NOT NULL, series_key TEXT NOT NULL, observation_date TEXT NOT NULL, ingested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), value DOUBLE PRECISION NOT NULL, z_score DOUBLE PRECISION, source TEXT NOT NULL, payload_json JSONB, PRIMARY KEY (app_id, series_key, observation_date))`);
    await neonQuery(env, `CREATE TABLE IF NOT EXISTS wq_live_jobs_v1 (job_id TEXT PRIMARY KEY, source TEXT NOT NULL, title TEXT NOT NULL, employer TEXT, metro_id TEXT, region_code TEXT, location_text TEXT, soc_code TEXT, work_mode TEXT, min_pay DOUBLE PRECISION, max_pay DOUBLE PRECISION, url TEXT, posted_at TEXT, ingested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), dedupe_key TEXT)`);
    await neonQuery(env, `ALTER TABLE wq_live_jobs_v1 ADD COLUMN IF NOT EXISTS region_code TEXT`);
    await neonQuery(env, `ALTER TABLE wq_live_jobs_v1 ADD COLUMN IF NOT EXISTS dedupe_key TEXT`);
  }
  schemaReady = true;
}

async function fetchSharedOverlays(env) {
  const overlay = {
    macroCapexRegime: 1.0,
    macroSource: "baseline_prior",
    crimeOverrides: {},
    euVacancyOverrides: {},
    learnedWeights: { ...PRIOR_NOS_WEIGHTS },
    learnedSampleCount: 0,
    liveJobCountByMetro: {},
    liveJobsBySource: {},
    liveJobsSample: [],
  };

  if (env && env.DB) {
    try {
      const wRow = await env.DB.prepare(`SELECT sample_count, active_weights_json FROM learned_factor_weights_v1 WHERE app_id IN (?, 'nomadquant') AND model_id = ? ORDER BY updated_at DESC LIMIT 1`).bind(APP_ID, MODEL_ID_FRESH).first();
      if (wRow && wRow.active_weights_json) {
        overlay.learnedWeights = { ...PRIOR_NOS_WEIGHTS, ...JSON.parse(wRow.active_weights_json) };
        overlay.learnedSampleCount = Number(wRow.sample_count || 0);
      }
      const counts = await env.DB.prepare(`SELECT metro_id, COUNT(*) AS cnt FROM wq_live_jobs_v1 GROUP BY metro_id`).all();
      for (const r of (counts && counts.results) || []) if (r.metro_id) overlay.liveJobCountByMetro[r.metro_id] = Number(r.cnt || 0);
      const srcCounts = await env.DB.prepare(`SELECT source, COUNT(*) AS cnt FROM wq_live_jobs_v1 GROUP BY source`).all();
      for (const r of (srcCounts && srcCounts.results) || []) if (r.source) overlay.liveJobsBySource[r.source] = Number(r.cnt || 0);
      const recent = await env.DB.prepare(`SELECT job_id, source, title, employer, metro_id, region_code, location_text, soc_code, work_mode, min_pay, max_pay, url, posted_at FROM wq_live_jobs_v1 ORDER BY ingested_at DESC LIMIT 180`).all();
      overlay.liveJobsSample = (recent && recent.results) || [];
      const euPit = await env.DB.prepare(`SELECT series_key, value FROM pit_observations_v1 WHERE app_id = ? AND series_key LIKE 'eurostat_jvr_%' ORDER BY observation_date DESC LIMIT 32`).bind(APP_ID).all();
      for (const r of (euPit && euPit.results) || []) {
        const cc = String(r.series_key || "").replace("eurostat_jvr_", "").toUpperCase();
        if (cc && Number.isFinite(Number(r.value))) overlay.euVacancyOverrides[cc] = Number(r.value);
      }
    } catch (_) {}
  }

  if (env && env.DATABASE_URL) {
    try {
      const mRes = await neonQuery(env, `SELECT z_score FROM pit_observations_v1 WHERE app_id IN ('priovex', 'macrovex') ORDER BY observation_date DESC LIMIT 12`);
      if (mRes.ok && mRes.rows.length > 0) {
        const avgZ = mRes.rows.reduce((a, r) => a + Number(r.z_score || 0), 0) / mRes.rows.length;
        overlay.macroCapexRegime = Math.max(0.85, Math.min(1.18, 1 + avgZ * 0.06));
        overlay.macroSource = "neon_shared_priovex_pit";
      }
      const cRes = await neonQuery(env, `SELECT series_key, value FROM pit_observations_v1 WHERE app_id = 'crimequant' ORDER BY observation_date DESC LIMIT 220`);
      if (cRes.ok && cRes.rows.length > 0) {
        for (const r of cRes.rows) {
          const code = String(r.series_key || "").replace(/^safety_/i, "").toUpperCase();
          if (code && Number.isFinite(Number(r.value))) overlay.crimeOverrides[code] = Math.max(20, Math.min(98, Number(r.value)));
        }
      }
      if (overlay.liveJobsSample.length === 0) {
        const nJobs = await neonQuery(env, `SELECT job_id, source, title, employer, metro_id, region_code, location_text, soc_code, work_mode, min_pay, max_pay, url, posted_at FROM wq_live_jobs_v1 ORDER BY ingested_at DESC LIMIT 180`);
        if (nJobs.ok && nJobs.rows.length > 0) overlay.liveJobsSample = nJobs.rows;
      }
    } catch (_) {}
  }
  return overlay;
}

// ==============================================================================
// QUANT ENGINE: 214-HUB FRESH-START SCORING & SMART ALTERNATES
// ==============================================================================
function haversineMiles(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function meanStd(vals) {
  const n = vals.length || 1;
  const mean = vals.reduce((a, b) => a + b, 0) / n;
  const v = vals.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
  return { mean, std: Math.sqrt(v) || 1 };
}

function winsorZ(v, m, s) {
  return Math.max(-3, Math.min(3, (v - m) / (s || 1)));
}

function scoreCareers(corridorId = "US_AVG", macroRegime = 1.0) {
  const corr = CORRIDORS.find((c) => c.id === corridorId) || null;
  const rppFactor = corr ? 100 / corr.rpp : 1.0;

  const enriched = OCCUPATIONS.map((o) => {
    const realP10 = Math.round(o.p10 * rppFactor);
    const realP50 = Math.round(o.p50 * rppFactor);
    const realP75 = Math.round(o.p75 * rppFactor);
    const displacementRisk = o.autoShare * (1 - 0.60 * o.phiPhys) * (1 - 0.55 * o.lambdaMoat);
    const aiInsulation = Number(Math.max(5, Math.min(99, 100 * (1 - displacementRisk) - (1 - o.phiPhys) * (1 - o.lambdaMoat) * 12)).toFixed(1));
    const oppWage = o.paidTraining ? 4000 : OPPORTUNITY_WAGE_FULL;
    const totalInvest = Math.max(900, o.credCost + oppWage * (o.trainMonths / 12));
    const annualGain = Math.max(2500, realP10 - BASELINE_WAGE + (realP50 - realP10) * 0.35);
    const paybackMonths = Math.max(1, Math.round((totalInvest / annualGain) * 12));
    const elarScore = Number(Math.max(10, Math.min(99, 24 * Math.log2(1 + (annualGain / totalInvest) * 3.0))).toFixed(1));
    const logOpenings = Math.log10(Math.max(100, o.openings));
    const adjTight = o.tightness * (o.macroSector === "AI_CAPEX" || o.macroSector === "GRID_POWER" ? macroRegime : 1.0);
    return { ...o, realP10, realP50, realP75, aiInsulation, paybackMonths, elarScore, logOpenings, adjTight };
  });

  const sW = meanStd(enriched.map((x) => x.realP50));
  const sO = meanStd(enriched.map((x) => x.logOpenings));
  const sG = meanStd(enriched.map((x) => x.growth10yr));
  const sT = meanStd(enriched.map((x) => x.adjTight));

  return enriched.map((x) => {
    const rawEos = 0.30 * winsorZ(x.realP50, sW.mean, sW.std) + 0.25 * winsorZ(x.logOpenings, sO.mean, sO.std) + 0.20 * winsorZ(x.growth10yr, sG.mean, sG.std) + 0.25 * winsorZ(x.adjTight, sT.mean, sT.std);
    const eosScore = Number(Math.max(8, Math.min(99, 54 + rawEos * 21)).toFixed(1));
    const freshStartScore = Number((0.40 * x.elarScore + 0.35 * x.aiInsulation + 0.25 * eosScore).toFixed(1));
    return { ...x, eosScore, freshStartScore };
  });
}

function scoreCorridors(params, overlay) {
  const region = (params.region || "ALL").toUpperCase();
  const zone = (params.zone || "ALL").toUpperCase();
  const mode = (params.mode || "all").toLowerCase();
  const urgency = (params.urgency || "fresh30").toLowerCase();
  const housingMode = (params.housing || "vehicle").toLowerCase();
  const minSafety = Number(params.minSafety || 0);
  const q = String(params.q || "").trim().toLowerCase();
  const w = overlay.learnedWeights || PRIOR_NOS_WEIGHTS;

  const careers = scoreCareers("US_AVG", overlay.macroCapexRegime).filter((o) => {
    if (o.quadrant === "COMPRESSION_ZONE") return false;
    if (urgency === "week1") return o.startSpeed === "WEEK_1" || o.tier === "E1";
    if (urgency === "fresh30") return o.startSpeed !== "REMOTE_AI" || o.noDegree;
    return true;
  }).filter((o) => (mode === "remote" ? o.remoteEligible : mode === "onsite" ? !o.remoteEligible : true));

  const avgStartWage = careers.length ? careers.reduce((a, o) => a + (urgency === "week1" ? o.p10 : o.p50 * 0.86), 0) / careers.length : 56000;
  const wSum = (w.liveHiring || 0.3) + (w.nomadNetKeep || 0.25) + (w.entrySpeedFit || 0.2) + (w.safetyOvernight || 0.15) + (w.macroAiWind || 0.1);

  return CORRIDORS.filter((c) => region === "ALL" || c.region.toUpperCase() === region)
    .filter((c) => zone === "ALL" || c.zone.toUpperCase() === zone)
    .filter((c) => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.subregion.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.topHiring.some((h) => h.toLowerCase().includes(q))
      );
    })
    .map((c) => {
      const liveExtra = overlay.liveJobCountByMetro[c.id] || 0;
      const activeListings = c.liveOpenings + liveExtra * 20;
      const safety = overlay.crimeOverrides[c.id] != null ? overlay.crimeOverrides[c.id] : c.safetyScore;
      const vacRate = overlay.euVacancyOverrides[c.country] != null ? overlay.euVacancyOverrides[c.country] : c.vacancyRate;

      const regWageMult = c.region === "Europe" ? 0.88 : c.region === "Canada" ? 0.90 : 1.0;
      const localGross = avgStartWage * regWageMult * (0.94 + (c.rpp - 100) * 0.0045);
      const monthlyTakeHome = (localGross * 0.77) / 12;
      const monthlyBurn = housingMode === "apartment" ? c.rent1brMo + 820 : c.nomadBurnMo;
      const netMonthly = Math.max(220, monthlyTakeHome - monthlyBurn);
      const netWeekly = Math.round(netMonthly / 4.33);

      const activeLq = mode === "remote" ? c.lqAi : mode === "onsite" ? c.lqTrade : Math.max(c.lqAi, c.lqTrade);
      const pLiveHiring = Math.max(15, Math.min(99, 26 * Math.log10(Math.max(100, activeListings)) * 0.50 + activeLq * 15 + vacRate * 4.2 + c.qwiAccel * 1.4));
      const pNetKeep = Math.max(12, Math.min(99, ((netWeekly - 220) / 980) * 100));
      const pEntrySpeed = Math.max(18, Math.min(99, (mode === "remote" ? c.connectivity * 0.65 + 28 : c.lqTrade * 30 + vacRate * 6 + 18)));
      const pSafetyOvernight = Math.max(15, Math.min(99, housingMode === "apartment" ? safety * 0.75 + 22 : safety * 0.55 + c.overnightScore * 0.45));
      const pMacroWind = Math.max(18, Math.min(99, c.macroBoost * overlay.macroCapexRegime * 0.92 + (c.channel === "DUAL" ? 7 : 0)));

      const freshStartNos = Number(((w.liveHiring * pLiveHiring + w.nomadNetKeep * pNetKeep + w.entrySpeedFit * pEntrySpeed + w.safetyOvernight * pSafetyOvernight + w.macroAiWind * pMacroWind) / (wSum || 1)).toFixed(1));

      const quickJobs = careers.slice().sort((a, b) => b.freshStartScore - a.freshStartScore).slice(0, 4).map((r) => ({
        soc: r.soc, title: r.title, tier: r.tier, startSpeed: r.startSpeed,
        estHourly: Math.max(16, Math.round(r.hourlyUsd * regWageMult * (0.94 + (c.rpp - 100) * 0.0045))),
        aiInsulation: r.aiInsulation, housingPerDiem: r.housingPerDiem,
      }));

      const liveListings = (overlay.liveJobsSample || []).filter((j) =>
        mode === "remote" ? j.work_mode === "remote" || j.metro_id === "REMOTE" : j.metro_id === c.id || (j.region_code === c.region.toUpperCase() && j.work_mode === "remote")
      ).slice(0, 4);

      return {
        ...c,
        safetyScore: safety,
        vacancyRate: vacRate,
        activeListings,
        monthlyBurn,
        netWeekly,
        netMonthly: Math.round(netMonthly),
        nosScore: freshStartNos,
        grade: freshStartNos >= 82 ? "S" : freshStartNos >= 74 ? "A" : freshStartNos >= 64 ? "B" : "C",
        pulsing: activeLq >= 1.55 && c.qwiAccel >= 7.5,
        pillars: {
          liveHiring: Number(pLiveHiring.toFixed(1)),
          nomadNetKeep: Number(pNetKeep.toFixed(1)),
          entrySpeedFit: Number(pEntrySpeed.toFixed(1)),
          safetyOvernight: Number(pSafetyOvernight.toFixed(1)),
          macroAiWind: Number(pMacroWind.toFixed(1)),
        },
        quickJobs,
        liveListings,
      };
    })
    .filter((c) => c.safetyScore >= minSafety)
    .sort((a, b) => b.nosScore - a.nosScore);
}

// ==============================================================================
// SMART ALTERNATE DESTINATION ADVISOR ACROSS ALL 214 HUBS (POST /api/smart-advisor)
// ==============================================================================
async function handleSmartAdvisor(request, env, overlay) {
  const origin = getAllowedOrigin(request);
  if (request.headers.get("Origin") && !origin) return jsonResponse({ error: "Origin not permitted" }, request, 403);
  if (!checkRateLimit(request.headers.get("CF-Connecting-IP") || "anon", 25, 60000)) return jsonResponse({ error: "Rate limit exceeded." }, request, 429);

  let body = {};
  try { body = await request.json(); } catch (_) {}

  const originId = String(body.originId || "").toUpperCase();
  const destId = String(body.destId || "DEN").toUpperCase();
  const mode = String(body.mode || "all").toLowerCase();
  const urgency = String(body.urgency || "week1").toLowerCase();
  const housing = String(body.housing || "vehicle").toLowerCase();
  const skills = body.skills || { mech: 60, tech: 50, diag: 55, care: 45, ops: 65, comm: 50, safe: 60, elec: 45 };

  const allScored = scoreCorridors({ region: "ALL", zone: "ALL", mode, urgency, housing, minSafety: 0 }, overlay);
  const target = allScored.find((c) => c.id === destId) || allScored[0];
  const startHub = allScored.find((c) => c.id === originId) || null;

  const regionRadius = target.region === "Europe" ? 320 : 450;
  const regionalAlternates = allScored
    .filter((c) => c.id !== target.id && c.region === target.region)
    .map((c) => ({ ...c, distFromTarget: Math.round(haversineMiles(target.lat, target.lon, c.lat, c.lon)), nosDelta: Number((c.nosScore - target.nosScore).toFixed(1)), weeklyDelta: c.netWeekly - target.netWeekly }))
    .filter((c) => c.distFromTarget <= regionRadius)
    .sort((a, b) => (b.nosScore + (b.safetyScore - target.safetyScore) * 0.15) - (a.nosScore + (a.safetyScore - target.safetyScore) * 0.15))
    .slice(0, 3);

  const usedIds = new Set([target.id, ...regionalAlternates.map((r) => r.id)]);
  const nationalAlternates = allScored
    .filter((c) => c.region === target.region && !usedIds.has(c.id))
    .map((c) => ({ ...c, distFromTarget: Math.round(haversineMiles(target.lat, target.lon, c.lat, c.lon)), nosDelta: Number((c.nosScore - target.nosScore).toFixed(1)), weeklyDelta: c.netWeekly - target.netWeekly }))
    .sort((a, b) => b.nosScore - a.nosScore)
    .slice(0, 3);

  // En-route work stops between origin and destination (supports US<->Canada cross-border corridors too!)
  let alongTheWayStops = [];
  const sameContinent = startHub && (startHub.region === target.region || (["USA", "Canada"].includes(startHub.region) && ["USA", "Canada"].includes(target.region)));
  if (startHub && startHub.id !== target.id && sameContinent) {
    const directDist = haversineMiles(startHub.lat, startHub.lon, target.lat, target.lon);
    alongTheWayStops = allScored
      .filter((c) => c.id !== startHub.id && c.id !== target.id)
      .filter((c) => (target.region === "Europe" ? c.region === "Europe" : c.region !== "Europe"))
      .map((c) => {
        const d1 = haversineMiles(startHub.lat, startHub.lon, c.lat, c.lon);
        const d2 = haversineMiles(c.lat, c.lon, target.lat, target.lon);
        const detour = Math.max(0, Math.round(d1 + d2 - directDist));
        return { ...c, milesFromOrigin: Math.round(d1), milesToDest: Math.round(d2), detourMiles: detour };
      })
      .filter((c) => c.detourMiles <= Math.max(120, directDist * 0.25) && c.milesFromOrigin >= 60 && c.milesToDest >= 60)
      .sort((a, b) => (b.nosScore - b.detourMiles * 0.05) - (a.nosScore - a.detourMiles * 0.05))
      .slice(0, 3);
  }

  const careers = scoreCareers(target.id, overlay.macroCapexRegime)
    .filter((o) => o.quadrant !== "COMPRESSION_ZONE")
    .map((o) => {
      let num = 0, den = 0;
      for (const sk of SKILL_KEYS) {
        const req = Number(o.skills[sk.key] || 10);
        const usr = Number(skills[sk.key] ?? 45);
        const imp = req / 100;
        num += imp * Math.min(usr, req);
        den += imp * req;
      }
      const cov = den > 0 ? (num / den) * 100 : 50;
      const urgencyBoost = urgency === "week1" && o.startSpeed === "WEEK_1" ? 14 : urgency === "fresh30" && (o.startSpeed === "WEEK_1" || o.startSpeed === "MONTH_1_3") ? 8 : 0;
      const fit = Number(Math.max(10, Math.min(99, cov * 0.72 + o.freshStartScore * 0.28 + urgencyBoost)).toFixed(1));
      return { ...o, fitScore: fit };
    })
    .sort((a, b) => b.fitScore - a.fitScore);

  const topFastCashCareer = careers.find((c) => c.startSpeed === "WEEK_1" || c.alongTheWay) || careers[0];
  const topLongTermCareer = careers.find((c) => c.startSpeed === "APPRENTICE" || c.quadrant === "AI_FRONTIER") || careers[1] || careers[0];

  const deterministicBrief = {
    engine: "deterministic_macrovex_v4",
    headline: `${target.name} scores ${target.nosScore}/100 (Grade ${target.grade}, ~$${target.netWeekly}/wk kept). ${regionalAlternates[0] && regionalAlternates[0].nosDelta > 0 ? `Nearby alternate ${regionalAlternates[0].name} (${regionalAlternates[0].distFromTarget} mi away) beats it by +${regionalAlternates[0].nosDelta} pts (+$${Math.max(0, regionalAlternates[0].weeklyDelta)}/wk).` : `Top ${target.region} hidden gem: ${nationalAlternates[0] ? nationalAlternates[0].name : target.name} (NOS ${nationalAlternates[0] ? nationalAlternates[0].nosScore : target.nosScore}).`}`,
    strategyNote: `Start with ${topFastCashCareer.title} (~$${topFastCashCareer.hourlyUsd}/hr, ${topFastCashCareer.bridgeCert}) for immediate cash flow, then build toward ${topLongTermCareer.title} (AI-Proof ${topLongTermCareer.aiInsulation}/100).`,
  };

  let advisorBrief = deterministicBrief;
  if (env && env.GEMINI_API_KEY) {
    try {
      const gRes = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: `You are NomadQuant Smart Advisor helping someone start fresh or find work along the way across 214 hubs in USA, Canada & Europe. Using ONLY these real scores, write a sharp 2-sentence headline comparing their target destination to the best regional/national alternate, and a 2-sentence practical job action plan. Plain English, no fluff, no HTML.\nDATA: ${JSON.stringify({ target: { name: target.name, nos: target.nosScore, weekly: target.netWeekly, safety: target.safetyScore, overnight: target.overnightScore }, bestRegional: regionalAlternates[0] ? { name: regionalAlternates[0].name, nos: regionalAlternates[0].nosScore, weekly: regionalAlternates[0].netWeekly, dist: regionalAlternates[0].distFromTarget } : null, bestNational: nationalAlternates[0] ? { name: nationalAlternates[0].name, nos: nationalAlternates[0].nosScore, weekly: nationalAlternates[0].netWeekly } : null, enRouteCount: alongTheWayStops.length, fastJob: topFastCashCareer.title, longJob: topLongTermCareer.title, urgency, housing })}` }] }],
          generationConfig: {
            temperature: 0.2, maxOutputTokens: 320, thinkingConfig: { thinkingBudget: 0 },
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: { headline: { type: "STRING" }, strategyNote: { type: "STRING" } },
              required: ["headline", "strategyNote"],
            },
          },
        }),
      });
      if (gRes.ok) {
        const gJson = await gRes.json();
        const txt = gJson && gJson.candidates && gJson.candidates[0] && gJson.candidates[0].content && gJson.candidates[0].content.parts && gJson.candidates[0].content.parts[0] && gJson.candidates[0].content.parts[0].text;
        if (txt) {
          const p = JSON.parse(txt);
          advisorBrief = { engine: "gemini-2.5-flash", headline: stripHtml(p.headline || deterministicBrief.headline), strategyNote: stripHtml(p.strategyNote || deterministicBrief.strategyNote) };
        }
      }
    } catch (_) {}
  }

  return jsonResponse({
    advisorBrief,
    target,
    origin: startHub,
    alongTheWayStops,
    regionalAlternates,
    nationalAlternates,
    careerMatches: {
      immediateCash: topFastCashCareer,
      upwardPath: topLongTermCareer,
      topFive: careers.slice(0, 5),
    },
  }, request);
}

// ==============================================================================
// LIVE MULTI-REGION INGESTION MAPPED ACROSS ALL 214 HUBS
// ==============================================================================
function matchHubByCoordsOrText(lat, lon, locText) {
  if (Number.isFinite(lat) && Number.isFinite(lon) && (lat !== 0 || lon !== 0)) {
    let best = null, bestD = Infinity;
    for (const c of CORRIDORS) {
      const d = haversineMiles(lat, lon, c.lat, c.lon);
      if (d < bestD) { bestD = d; best = c; }
    }
    if (best && bestD <= 160) return { id: best.id, region: best.region.toUpperCase() };
  }
  const s = String(locText || "").toLowerCase();
  if (/\b(remote|anywhere|worldwide)\b/.test(s)) {
    const reg = /canada/.test(s) ? "CANADA" : /europe|uk|germany|france|netherlands|spain|poland|ireland/.test(s) ? "EUROPE" : "USA";
    return { id: "REMOTE", region: reg };
  }
  for (const c of CORRIDORS) {
    const cityWord = c.name.split(",")[0].split("-")[0].split("/")[0].trim().toLowerCase();
    if (cityWord.length >= 4 && s.includes(cityWord)) {
      return { id: c.id, region: c.region.toUpperCase() };
    }
  }
  const regFallback = /canada|ontario|alberta|quebec|british columbia/.test(s) ? "CANADA" : /europe|uk|united kingdom|germany|france|netherlands|austria|switzerland|sweden|norway|spain|italy|poland|ireland/.test(s) ? "EUROPE" : "USA";
  return { id: regFallback === "USA" ? "US" : regFallback, region: regFallback };
}

async function saveJob(env, row, nowIso, seen) {
  const dk = `${String(row.employer || "").toLowerCase().slice(0, 35)}|${String(row.title || "").toLowerCase().slice(0, 65)}`;
  if (seen.has(dk)) return false;
  seen.add(dk);
  if (env && env.DB) {
    try {
      await env.DB.prepare(
        `INSERT OR REPLACE INTO wq_live_jobs_v1 (job_id, source, title, employer, metro_id, region_code, location_text, soc_code, work_mode, min_pay, max_pay, url, posted_at, ingested_at, dedupe_key)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(row.job_id, row.source, row.title, row.employer, row.metro_id, row.region_code, row.location_text, row.soc_code, row.work_mode, row.min_pay || 0, row.max_pay || 0, row.url, row.posted_at, nowIso, dk).run();
    } catch (_) {}
  }
  if (env && env.DATABASE_URL) {
    await neonQuery(
      env,
      `INSERT INTO wq_live_jobs_v1 (job_id, source, title, employer, metro_id, region_code, location_text, soc_code, work_mode, min_pay, max_pay, url, posted_at, ingested_at, dedupe_key)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,NOW(),$14)
       ON CONFLICT (job_id) DO UPDATE SET title = EXCLUDED.title, ingested_at = NOW()`,
      [row.job_id, row.source, row.title, row.employer, row.metro_id, row.region_code, row.location_text, row.soc_code, row.work_mode, row.min_pay || 0, row.max_pay || 0, row.url, row.posted_at, dk]
    );
  }
  return true;
}

async function runMultiRegionSync(env) {
  await ensureSchemas(env);
  const today = new Date().toISOString().slice(0, 10);
  const nowIso = new Date().toISOString();
  const seen = new Set();
  const rep = { version: VERSION, date: today, greenhouse: 0, ashby: 0, lever: 0, jobicyUsCaEu: 0, himalayas: 0, usajobs: 0, eurostatCountries: 0 };

  for (const g of [{ geo: "usa", reg: "USA" }, { geo: "canada", reg: "CANADA" }, { geo: "europe", reg: "EUROPE" }]) {
    const r = await fetchJsonSafe(`https://jobicy.com/api/v2/remote-jobs?count=15&geo=${g.geo}`, { headers: { "User-Agent": "PrioVex-NomadQuant/4.0" } }, 7000);
    if (r.ok && r.data && Array.isArray(r.data.jobs)) {
      for (const j of r.data.jobs.slice(0, 15)) {
        const ok = await saveJob(env, {
          job_id: `jobicy_${g.geo}_${j.id}`, source: "Jobicy", title: stripHtml(j.jobTitle).slice(0, 140),
          employer: stripHtml(j.companyName || "Remote Co").slice(0, 100), metro_id: "REMOTE", region_code: g.reg,
          location_text: stripHtml(j.jobGeo || g.reg).slice(0, 100), soc_code: "15-1299", work_mode: "remote",
          min_pay: Number(j.annualSalaryMin || j.salaryMin || 0), max_pay: Number(j.annualSalaryMax || j.salaryMax || 0),
          url: String(j.url || "https://jobicy.com").slice(0, 240), posted_at: String(j.pubDate || today).slice(0, 10),
        }, nowIso, seen);
        if (ok) rep.jobicyUsCaEu += 1;
      }
    }
  }

  await Promise.all(DEFAULT_GREENHOUSE_BOARDS.map(async (b) => {
    const r = await fetchJsonSafe(`https://boards-api.greenhouse.io/v1/boards/${b.slug}/jobs?content=false`, { headers: { "User-Agent": "PrioVex-NomadQuant/4.0" } }, 6500);
    if (!r.ok || !r.data || !Array.isArray(r.data.jobs)) return;
    for (const j of r.data.jobs.slice(0, 12)) {
      const loc = stripHtml((j.location && j.location.name) || "USA").slice(0, 100);
      const m = matchHubByCoordsOrText(NaN, NaN, loc);
      const ok = await saveJob(env, {
        job_id: `gh_${b.slug}_${j.id}`, source: "Greenhouse", title: stripHtml(j.title).slice(0, 140),
        employer: b.label, metro_id: m.id, region_code: m.region, location_text: loc, soc_code: "15-1299",
        work_mode: m.id === "REMOTE" ? "remote" : "onsite", min_pay: 0, max_pay: 0,
        url: String(j.absolute_url || `https://boards.greenhouse.io/${b.slug}`).slice(0, 240), posted_at: String(j.updated_at || today).slice(0, 10),
      }, nowIso, seen);
      if (ok) rep.greenhouse += 1;
    }
  }));

  await Promise.all(DEFAULT_ASHBY_BOARDS.map(async (b) => {
    const r = await fetchJsonSafe(`https://api.ashbyhq.com/posting-api/job-board/${b.slug}?includeCompensation=true`, { headers: { "User-Agent": "PrioVex-NomadQuant/4.0" } }, 6500);
    if (!r.ok || !r.data || !Array.isArray(r.data.jobs)) return;
    for (const j of r.data.jobs.filter((x) => x.isListed !== false).slice(0, 12)) {
      const loc = stripHtml(j.location || "USA").slice(0, 100);
      const m = j.isRemote ? { id: "REMOTE", region: "USA" } : matchHubByCoordsOrText(NaN, NaN, loc);
      const ok = await saveJob(env, {
        job_id: `ashby_${b.slug}_${j.id}`, source: "Ashby", title: stripHtml(j.title).slice(0, 140),
        employer: b.label, metro_id: m.id, region_code: m.region, location_text: loc, soc_code: "15-1299",
        work_mode: j.isRemote ? "remote" : "onsite", min_pay: 0, max_pay: 0,
        url: String(j.jobUrl || `https://jobs.ashbyhq.com/${b.slug}`).slice(0, 240), posted_at: String(j.publishedAt || today).slice(0, 10),
      }, nowIso, seen);
      if (ok) rep.ashby += 1;
    }
  }));

  await Promise.all(DEFAULT_LEVER_BOARDS.map(async (b) => {
    const r = await fetchJsonSafe(`https://api.lever.co/v0/postings/${b.slug}?mode=json`, { headers: { "User-Agent": "PrioVex-NomadQuant/4.0" } }, 6500);
    if (!r.ok || !Array.isArray(r.data)) return;
    for (const j of r.data.slice(0, 10)) {
      const loc = stripHtml((j.categories && j.categories.location) || "USA").slice(0, 100);
      const m = matchHubByCoordsOrText(NaN, NaN, loc);
      const ok = await saveJob(env, {
        job_id: `lever_${b.slug}_${j.id}`, source: "Lever", title: stripHtml(j.text).slice(0, 140),
        employer: b.label, metro_id: m.id, region_code: m.region, location_text: loc, soc_code: "15-1299",
        work_mode: m.id === "REMOTE" ? "remote" : "onsite", min_pay: 0, max_pay: 0,
        url: String(j.hostedUrl || `https://jobs.lever.co/${b.slug}`).slice(0, 240), posted_at: today,
      }, nowIso, seen);
      if (ok) rep.lever += 1;
    }
  }));

  {
    const r = await fetchJsonSafe("https://himalayas.app/jobs/api?limit=15", { headers: { "User-Agent": "PrioVex-NomadQuant/4.0" } }, 7000);
    if (r.ok && r.data && Array.isArray(r.data.jobs)) {
      for (const j of r.data.jobs.slice(0, 15)) {
        const ok = await saveJob(env, {
          job_id: `him_${j.guid || j.slug}`, source: "Himalayas", title: stripHtml(j.title).slice(0, 140),
          employer: stripHtml(j.companyName || "Remote Co").slice(0, 100), metro_id: "REMOTE", region_code: "USA",
          location_text: "USA / Canada / Europe Remote", soc_code: "15-1299", work_mode: "remote",
          min_pay: Number(j.minSalary || 0), max_pay: Number(j.maxSalary || 0),
          url: String(j.applicationLink || "https://himalayas.app").slice(0, 240), posted_at: today,
        }, nowIso, seen);
        if (ok) rep.himalayas += 1;
      }
    }
  }

  {
    const euUrl = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/jvs_q_r21?format=JSON&lang=en&nace_r2=B-S&sizeclas=TOTAL&indic_em=JOBRATE&s_adj=NSA&lastTimePeriod=1";
    const euRes = await fetchJsonSafe(euUrl, { headers: { "User-Agent": "PrioVex-NomadQuant/4.0" } }, 7500);
    if (euRes.ok && euRes.data && euRes.data.dimension && euRes.data.dimension.geo && euRes.data.value) {
      const geoIdx = euRes.data.dimension.geo.category.index || {};
      const vals = euRes.data.value || {};
      for (const [cc, pos] of Object.entries(geoIdx)) {
        const val = Number(vals[String(pos)]);
        if (Number.isFinite(val) && cc.length === 2 && env && env.DB) {
          try {
            await env.DB.prepare(`INSERT OR REPLACE INTO pit_observations_v1 (app_id, series_key, observation_date, ingested_at, value, z_score, source, payload_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).bind(APP_ID, `eurostat_jvr_${cc.toLowerCase()}`, today, nowIso, val, Number(((val - 2.0) / 0.8).toFixed(2)), "EUROSTAT_API", JSON.stringify({ country: cc })).run();
            rep.eurostatCountries += 1;
          } catch (_) {}
        }
      }
    }
  }

  if (env && env.USAJOBS_API_KEY && env.USAJOBS_USER_AGENT) {
    const r = await fetchJsonSafe("https://data.usajobs.gov/api/search?Keyword=electrician%20OR%20park%20ranger%20OR%20HVAC%20OR%20nurse&ResultsPerPage=20", {
      headers: { "Host": "data.usajobs.gov", "User-Agent": env.USAJOBS_USER_AGENT, "Authorization-Key": env.USAJOBS_API_KEY },
    }, 7000);
    if (r.ok && r.data) {
      for (const item of (r.data.SearchResult && r.data.SearchResult.SearchResultItems) || []) {
        const d = item.MatchedObjectDescriptor || {};
        const loc = (d.PositionLocation && d.PositionLocation[0]) || {};
        const m = matchHubByCoordsOrText(Number(loc.Latitude), Number(loc.Longitude), loc.LocationName);
        const ok = await saveJob(env, {
          job_id: `usajobs_${item.MatchedObjectId}`, source: "USAJOBS", title: stripHtml(d.PositionTitle).slice(0, 140),
          employer: stripHtml(d.OrganizationName || "US Federal").slice(0, 100), metro_id: m.id, region_code: "USA",
          location_text: stripHtml(loc.LocationName || "USA").slice(0, 100), soc_code: "33-2022", work_mode: "onsite",
          min_pay: 0, max_pay: 0, url: String(d.PositionURI || "https://www.usajobs.gov").slice(0, 240), posted_at: today,
        }, nowIso, seen);
        if (ok) rep.usajobs += 1;
      }
    }
  }

  return rep;
}

// ==============================================================================
// WORKER ROUTER (CANONICAL: wayline.priovex.app | 301 FROM nomadquant.priovex.app)
// ==============================================================================
export async function runWorkQuantCron(env) {
  return runMultiRegionSync(env);
}

export async function handleWorkQuantRequest(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname.toLowerCase() === "nomadquant.priovex.app") {
      url.hostname = "wayline.priovex.app";
      return Response.redirect(url.toString(), 301);
    }

    if (request.method === "OPTIONS") return jsonResponse({ ok: true }, request, 204);
    const path = url.pathname;
    if (path === "/" && url.hostname.toLowerCase().endsWith(".workers.dev")) {
      return Response.redirect(new URL("/work", url).toString(), 302);
    }
    if (!(path === "/work" || path.startsWith("/work/"))) return null;
    if (path.startsWith("/work/api/")) await ensureSchemas(env);

    if (path === "/work/api/health") {
      const neonCheck = env && env.DATABASE_URL ? await neonQuery(env, "SELECT NOW() AS ts") : { ok: false };
      const overlay = await fetchSharedOverlays(env);
      const countsByRegion = { USA: 0, Canada: 0, Europe: 0 };
      for (const c of CORRIDORS) countsByRegion[c.region] = (countsByRegion[c.region] || 0) + 1;
      return jsonResponse({
        app: "NOMAD QUANT (WAYLINE)",
        version: VERSION,
        canonicalDomain: "wayline.priovex.app",
        redirectedFrom: "nomadquant.priovex.app",
        bindings: {
          d1: Boolean(env && env.DB),
          neonPostgres: Boolean(neonCheck.ok),
          geminiAdvisor: Boolean(env && env.GEMINI_API_KEY),
          usajobs: Boolean(env && env.USAJOBS_API_KEY && env.USAJOBS_USER_AGENT),
        },
        ecosystem: {
          macroSource: overlay.macroSource,
          macroCapexRegime: Number(overlay.macroCapexRegime.toFixed(3)),
          eurostatOverrides: Object.keys(overlay.euVacancyOverrides).length,
          liveJobsCached: overlay.liveJobsSample.length,
          liveJobsBySource: overlay.liveJobsBySource,
        },
        counts: { totalHubs: CORRIDORS.length, ...countsByRegion, careers: OCCUPATIONS.length },
      }, request);
    }

    if (path === "/work/api/corridors") {
      const overlay = await fetchSharedOverlays(env);
      const list = scoreCorridors({
        region: url.searchParams.get("region") || "ALL",
        zone: url.searchParams.get("zone") || "ALL",
        mode: url.searchParams.get("mode") || "all",
        urgency: url.searchParams.get("urgency") || "fresh30",
        housing: url.searchParams.get("housing") || "vehicle",
        minSafety: url.searchParams.get("minSafety") || 0,
        q: url.searchParams.get("q") || "",
      }, overlay);
      return jsonResponse({ version: VERSION, count: list.length, totalUniverse: CORRIDORS.length, weights: overlay.learnedWeights, corridors: list }, request);
    }

    if (path === "/work/api/careers") {
      const overlay = await fetchSharedOverlays(env);
      const corridorId = (url.searchParams.get("corridor") || "US_AVG").toUpperCase();
      const speed = (url.searchParams.get("speed") || "ALL").toUpperCase();
      const q = (url.searchParams.get("q") || "").trim().toLowerCase();
      let list = scoreCareers(corridorId, overlay.macroCapexRegime);
      if (speed !== "ALL") list = list.filter((c) => c.startSpeed === speed);
      if (q) list = list.filter((c) => c.title.toLowerCase().includes(q) || c.sector.toLowerCase().includes(q) || c.topSkills.some((s) => s.toLowerCase().includes(q)));
      list.sort((a, b) => b.freshStartScore - a.freshStartScore);
      return jsonResponse({ count: list.length, careers: list }, request);
    }

    if (path === "/work/api/smart-advisor" && request.method === "POST") {
      const overlay = await fetchSharedOverlays(env);
      return handleSmartAdvisor(request, env, overlay);
    }

    if (path === "/work/api/live-jobs") {
      const overlay = await fetchSharedOverlays(env);
      const reg = (url.searchParams.get("region") || "ALL").toUpperCase();
      let jobs = overlay.liveJobsSample || [];
      if (reg !== "ALL") jobs = jobs.filter((j) => (j.region_code || "USA") === reg);
      return jsonResponse({ count: jobs.length, bySource: overlay.liveJobsBySource, jobs }, request);
    }

    if (path === "/work/api/cron-sync" && request.method === "POST") {
      if (env && env.ADMIN_TOKEN && (request.headers.get("Authorization") || "") !== `Bearer ${env.ADMIN_TOKEN}`) {
        return jsonResponse({ error: "Unauthorized" }, request, 401);
      }
      return jsonResponse({ ok: true, report: await runMultiRegionSync(env) }, request);
    }

    if (path === "/work" || path === "/work/" || path === "/work/index.html") {
      return new Response(renderHybridApp(), {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "content-language": "en",
          "cache-control": "public, max-age=120",
          "link": "<https://wayline.priovex.app/work>; rel=\"canonical\"",
          "x-robots-tag": "index, follow",
          "strict-transport-security": "max-age=31536000; includeSubDomains; preload",
          "x-content-type-options": "nosniff",
          "x-frame-options": "SAMEORIGIN",
          "referrer-policy": "strict-origin-when-cross-origin",
        },
      });
    }

    return jsonResponse({ error: "Not found" }, request, 404);
}

export default {
  async fetch(request, env, ctx) {
    const res = await handleWorkQuantRequest(request, env, ctx);
    return res || jsonResponse({ error: "Not found" }, request, 404);
  },
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(runWorkQuantCron(env));
  },
};

// ==============================================================================
// CLEAN, DYNAMIC 214-HUB HYBRID UI WITH ZONE ZOOM, SMART DE-COLLISION & (?) HELP
// ==============================================================================
function renderHybridApp() {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>NOMAD QUANT — 214-Hub Fresh-Start, Safety &amp; AI-Proof Career Atlas | wayline.priovex.app</title>
<link rel="canonical" href="https://wayline.priovex.app/work" />
<link rel="alternate" hreflang="en" href="https://wayline.priovex.app/work" />
<link rel="alternate" hreflang="x-default" href="https://wayline.priovex.app/work" />
<link rel="alternate" type="text/plain" href="https://wayline.priovex.app/llms.txt" title="LLMs Context" />
<meta property="og:type" content="website" />
<meta property="og:title" content="NOMAD QUANT — 214-Hub Fresh-Start, Safety &amp; AI-Proof Career Atlas" />
<meta property="og:description" content="Compare real weekly cash kept, safety, work-along-the-way stops, and AI-proof careers across 214 hubs in all 50 US states, Canada, and 27 European countries." />
<meta property="og:url" content="https://wayline.priovex.app/work" />
<meta property="og:image" content="https://priovex.app/icon-512.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="NOMAD QUANT — 214-Hub Fresh-Start &amp; AI-Proof Career Atlas" />
<meta name="twitter:image" content="https://priovex.app/icon-512.png" />
<script type="application/ld+json">
{"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":"https://wayline.priovex.app/#website","url":"https://wayline.priovex.app/work","name":"NOMAD QUANT by PRIOVEX"},{"@type":"SoftwareApplication","@id":"https://wayline.priovex.app/#app","name":"NOMAD QUANT","applicationCategory":"TravelApplication","operatingSystem":"Web","softwareVersion":"4.0.0","url":"https://wayline.priovex.app/work","description":"214-hub route safety, work-along-the-way, and AI-proof career intelligence platform across USA, Canada, and Europe."},{"@type":"Dataset","name":"Nomad Quant 214-Hub Fresh-Start & Hiring Opportunity Index","description":"Calibrated opportunity, real weekly net-keep, vacancy rate, safety, and AI-proof career metrics across 114 US, 35 Canadian, and 65 European hubs.","url":"https://wayline.priovex.app/work"},{"@type":"Organization","@id":"https://priovex.app/#org","name":"PRIOVEX LABS","url":"https://priovex.app","logo":{"@type":"ImageObject","url":"https://priovex.app/icon-512.png"},"sameAs":["https://priovex.app","https://crimequant.priovex.app","https://wayline.priovex.app","https://labs.priovex.app"]},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"PRIOVEX","item":"https://priovex.app/"},{"@type":"ListItem","position":2,"name":"NOMAD QUANT","item":"https://wayline.priovex.app/"}]},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How is the Fresh-Start Opportunity Score (NOS) calculated?","acceptedAnswer":{"@type":"Answer","text":"NOS weights 30% Live Hiring Pulse, 25% Real Weekly Net Cash Kept after vehicle or 1BR living costs, 20% Entry Speed & Skill Fit, 15% CrimeQuant Safety & Overnight Viability, and 10% MacroVex Regional Tailwind."}},{"@type":"Question","name":"Which regions are covered in version 4.0?","acceptedAnswer":{"@type":"Answer","text":"Version 4.0 covers 214 hubs across all 50 US states plus DC (114 hubs), all Canadian provinces and territories (35 hubs), and 27 European countries (65 hubs)."}}]}]}
</script>
<meta name="description" content="Start fresh across 214 calibrated hubs in all 50 US states, Canada, and 27 European countries. Compare real weekly net cash kept, safety, work-along-the-way stops, and AI-proof careers." />
<style>
  :root {
    --bg: #070c14; --bg-elev: #0f1726; --bg-card: #131e31;
    --border: rgba(148, 163, 184, 0.19); --text: #f1f5f9; --muted: #94a3b8;
    --cyan: #22d3ee; --emerald: #10b981; --amber: #f59e0b; --violet: #a855f7; --rose: #f43f5e;
    --shadow: 0 10px 28px rgba(0,0,0,0.42);
  }
  [data-theme="light"] {
    --bg: #f8fafc; --bg-elev: #ffffff; --bg-card: #ffffff;
    --border: rgba(15, 23, 42, 0.13); --text: #0f172a; --muted: #475569;
    --cyan: #0284c7; --emerald: #047857; --amber: #b45309; --violet: #7c3aed; --rose: #be123c;
    --shadow: 0 8px 22px rgba(15,23,42,0.08);
  }
  [data-theme="cream"] {
    --bg: #f6f1e7; --bg-elev: #fbf8f1; --bg-card: #fffdf8;
    --border: rgba(68, 55, 38, 0.16); --text: #221c14; --muted: #5c5143;
    --cyan: #0e7490; --emerald: #047857; --amber: #b45309; --violet: #6d28d9; --rose: #be123c;
    --shadow: 0 8px 22px rgba(58,44,24,0.08);
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0; background: var(--bg); color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
    line-height: 1.45; overflow-y: auto; overflow-x: clip; overscroll-behavior-y: auto; -webkit-font-smoothing: antialiased;
  }
  a { color: var(--cyan); text-decoration: none; }
  button, select, input { font-family: inherit; color: var(--text); }

  .topbar {
    position: sticky; top: 0; z-index: 40;
    background: color-mix(in srgb, var(--bg-elev) 93%, transparent);
    backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); padding: 10px 14px;
  }
  .topbar-inner { max-width: 1280px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .brand { display: flex; align-items: center; gap: 10px; }
  .brand-mark {
    width: 36px; height: 36px; border-radius: 10px;
    background: linear-gradient(135deg, var(--cyan), var(--emerald));
    display: grid; place-items: center; font-weight: 900; color: #051019; font-size: 14px;
  }
  .brand-title { font-weight: 900; letter-spacing: 0.04em; font-size: 16px; line-height: 1.1; }
  .brand-sub { font-size: 11px; color: var(--muted); }
  .engine-tag { font-size: 10px; font-weight: 700; color: var(--cyan); border: 1px solid color-mix(in srgb, var(--cyan) 40%, transparent); padding: 2px 7px; border-radius: 999px; margin-left: 6px; vertical-align: middle; }

  .top-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .pill {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 999px;
    padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
    white-space: nowrap;
  }
  .pill:hover { border-color: var(--cyan); }
  .pill.active { background: color-mix(in srgb, var(--cyan) 16%, var(--bg-card)); border-color: var(--cyan); color: var(--cyan); }
  .pill.primary { background: linear-gradient(135deg, var(--cyan), var(--violet)); border-color: transparent; color: #fff; }

  .nav-bar {
    max-width: 1280px; margin: 12px auto 0; padding: 0 14px;
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
  }
  .nav-btn {
    padding: 10px 8px; border-radius: 12px; font-size: 13px; font-weight: 800;
    background: var(--bg-card); border: 1px solid var(--border); cursor: pointer; text-align: center;
  }
  .nav-btn.active { border-color: var(--cyan); background: color-mix(in srgb, var(--cyan) 14%, var(--bg-card)); color: var(--cyan); }
  .nav-btn small { display: block; font-size: 10px; font-weight: 600; color: var(--muted); margin-top: 2px; }

  .q-help {
    display: inline-grid; place-items: center; width: 16px; height: 16px; border-radius: 999px;
    border: 1px solid color-mix(in srgb, var(--cyan) 55%, var(--border));
    background: color-mix(in srgb, var(--cyan) 12%, transparent);
    color: var(--cyan); font-size: 10px; font-weight: 900; line-height: 1;
    cursor: pointer; margin-left: 4px; vertical-align: middle; padding: 0;
  }
  .q-help:hover { background: var(--cyan); color: #051019; }

  .wrap { max-width: 1280px; margin: 14px auto 64px; padding: 0 14px; }
  .view { display: none; }
  .view.active { display: block; }

  .panel {
    background: var(--bg-card); border: 1px solid var(--border);
    border-radius: 16px; padding: 14px; box-shadow: var(--shadow); margin-bottom: 14px;
  }
  .panel-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; }
  .panel-title { font-size: 15px; font-weight: 800; }
  .panel-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }

  .controls { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }
  .zone-strip { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin-bottom: 12px; padding-bottom: 2px; }
  .zone-strip::-webkit-scrollbar { display: none; }
  .field {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 10px; padding: 8px 10px; font-size: 13px;
  }

  .two-col { display: grid; grid-template-columns: 1fr; gap: 14px; }
  @media (min-width: 920px) { .two-col { grid-template-columns: 1.38fr 1fr; } }
  .three-col { display: grid; grid-template-columns: 1fr; gap: 10px; }
  @media (min-width: 820px) { .three-col { grid-template-columns: repeat(3, 1fr); } }
  .card-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
  @media (min-width: 720px) { .card-grid { grid-template-columns: repeat(2, 1fr); } }

  .card {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 13px; padding: 12px;
    transition: border-color 0.15s;
  }
  .card:hover { border-color: var(--cyan); }
  .card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
  .card-title { font-weight: 800; font-size: 14px; }
  .card-sub { font-size: 11px; color: var(--muted); margin-top: 2px; }

  .metrics-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--border); }
  .m-box { text-align: center; }
  .m-lbl { font-size: 10px; color: var(--muted); font-weight: 700; display: flex; align-items: center; justify-content: center; }
  .m-val { font-size: 14px; font-weight: 800; margin-top: 2px; }

  .badges { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
  .badge { font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg-card); }
  .b-cyan { color: var(--cyan); border-color: color-mix(in srgb, var(--cyan) 45%, transparent); }
  .b-emerald { color: var(--emerald); border-color: color-mix(in srgb, var(--emerald) 45%, transparent); }
  .b-amber { color: var(--amber); border-color: color-mix(in srgb, var(--amber) 45%, transparent); }
  .b-violet { color: var(--violet); border-color: color-mix(in srgb, var(--violet) 45%, transparent); }
  .b-rose { color: var(--rose); border-color: color-mix(in srgb, var(--rose) 45%, transparent); }

  .map-box {
    width: 100%; border-radius: 12px; overflow: hidden; border: 1px solid var(--border);
    background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--cyan) 7%, var(--bg-elev)), var(--bg-elev));
  }
  .map-svg { width: 100%; height: auto; display: block; }
  @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.78; } 100% { transform: scale(2.3); opacity: 0; } }
  .pulse-ring { transform-box: fill-box; transform-origin: center; animation: pulseRing 2.2s ease-out infinite; }

  .bar-track { height: 7px; border-radius: 999px; background: color-mix(in srgb, var(--muted) 22%, transparent); overflow: hidden; margin-top: 4px; }
  .bar-fill { height: 100%; border-radius: 999px; }

  .slider-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 12px; }
  @media (min-width: 820px) { .slider-grid { grid-template-columns: repeat(4, 1fr); } }
  .slider-card { background: var(--bg-elev); border: 1px solid var(--border); border-radius: 10px; padding: 8px 10px; }
  .slider-card input { width: 100%; accent-color: var(--cyan); }

  .help-backdrop {
    position: fixed; inset: 0; z-index: 95; background: rgba(2,6,23,0.72); backdrop-filter: blur(5px);
    display: none; align-items: flex-end; justify-content: center; padding: 12px;
  }
  @media (min-width: 720px) { .help-backdrop { align-items: center; } }
  .help-backdrop.open { display: flex; }
  .help-sheet {
    width: 100%; max-width: 520px; background: var(--bg-card); border: 1px solid var(--cyan);
    border-radius: 16px; padding: 16px; box-shadow: 0 24px 60px rgba(0,0,0,0.65);
  }
  .help-k { font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--cyan); font-weight: 800; margin-top: 10px; }
  .help-p { font-size: 13px; margin: 4px 0 0; }

  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0; }
  .brand-title em { font-style: normal; color: #10b981; }
  .eco-pop-wrap { position: relative; }
  .eco-popover {
    position: absolute; right: 0; top: calc(100% + 8px); width: 290px; z-index: 70;
    background: var(--bg-card); border: 1px solid rgba(16,185,129,0.55); border-radius: 14px;
    padding: 10px; box-shadow: 0 18px 44px rgba(0,0,0,0.6); display: none;
  }
  .eco-popover.open { display: block; }
  .eco-item {
    display: flex; align-items: center; gap: 9px; padding: 8px; border-radius: 10px;
    border: 1px solid var(--border); margin-bottom: 6px; color: var(--text);
  }
  .eco-item:hover { border-color: var(--cyan); }
  .eco-item em { font-style: normal; color: var(--cyan); }
  .eco-strip { max-width: 1280px; margin: 0 auto 28px; padding: 0 14px; }
  .eco-strip-inner {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px;
    padding: 12px 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
  }
  .eco-pills { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .eco-pill-link {
    display: inline-flex; align-items: center; gap: 7px; padding: 6px 10px; border-radius: 10px;
    font-size: 11px; font-weight: 800; color: #f1f5f9; border: 1px solid var(--border);
  }
  .eco-pill-link em { font-style: normal; }
  .topbar { padding-top: max(10px, env(safe-area-inset-top)); }
</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="4" y="4" width="56" height="56" rx="15" fill="#06121b" stroke="#10b981" stroke-width="3.8"/><path d="M32 10L37.5 25L32 22L26.5 25L32 10Z" fill="#34d399"/><path d="M16 48C22 36 29 36 33 28C36 22 42 22 48 18" stroke="#fbbf24" stroke-width="4.8" stroke-linecap="round"/></svg>
        <div>
          <div class="brand-title">NOMAD <em>QUANT</em> <span class="engine-tag">WAYLINE v4.0 · WORKQUANT × MACROVEX</span></div>
          <div class="brand-sub">214 Calibrated Hubs · All 50 US States, Canada &amp; 27 European Countries</div>
        </div>
      </div>
      <div class="top-actions">
        <a class="pill" href="/" style="border-color:rgba(16,185,129,0.65);color:#10b981">← Nomad Quant</a>
        <select id="regionSelect" class="field" aria-label="Select region">
          <option value="USA">USA (114 Hubs · 50 States)</option>
          <option value="CANADA">Canada (35 Hubs · All Prov)</option>
          <option value="EUROPE">Europe (65 Hubs · 27 Countries)</option>
          <option value="ALL">All Regions (214 Hubs)</option>
        </select>
        <select id="housingSelect" class="field" aria-label="Living setup">
          <option value="vehicle">Living in Vehicle / Van</option>
          <option value="apartment">Starting Fresh (1BR Rent)</option>
        </select>
        <div class="eco-pop-wrap">
          <button id="ecoPopBtn" class="pill" type="button" style="border-color:rgba(16,185,129,0.6)">Ecosystem</button>
          <div id="ecoPopover" class="eco-popover">
            <div style="font-size:10px;font-weight:800;color:var(--muted);margin-bottom:6px;letter-spacing:0.06em">PRIOVEX ECOSYSTEM</div>
            <a class="eco-item" href="https://priovex.app" target="_blank" rel="noopener noreferrer" style="border-color:rgba(6,214,242,0.55)">
              <svg width="22" height="22" viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="15" fill="#060d1c" stroke="#06d6f2" stroke-width="3.8"/><circle cx="32" cy="32" r="17" stroke="#38bdf8" stroke-width="3" fill="rgba(6,214,242,0.14)"/><ellipse cx="32" cy="32" rx="8" ry="17" stroke="#7dd3fc" stroke-width="2.2"/><line x1="15" y1="32" x2="49" y2="32" stroke="#7dd3fc" stroke-width="2.2"/></svg>
              <div><div style="font-weight:800;font-size:12px">PRIO<em>VEX</em>.APP</div><div style="font-size:10px;color:var(--muted)">Markets, Custom Charts &amp; Options GEX</div></div>
            </a>
            <a class="eco-item" href="https://crimequant.priovex.app" target="_blank" rel="noopener noreferrer" style="border-color:rgba(239,68,68,0.55)">
              <svg width="22" height="22" viewBox="0 0 64 64" fill="none"><path d="M32 4L54 13V31C54 45.5 44.5 56 32 60C19.5 56 10 45.5 10 31V13L32 4Z" fill="#090d18" stroke="#ef4444" stroke-width="3.8"/><circle cx="32" cy="31" r="13" stroke="#38bdf8" stroke-width="2.8"/><circle cx="32" cy="31" r="4.2" fill="#ef4444"/></svg>
              <div><div style="font-weight:800;font-size:12px">CRIME <em style="color:#ef4444">QUANT</em></div><div style="font-size:10px;color:var(--muted)">Global Crime, Scanners, CCTV &amp; Live TV</div></div>
            </a>
            <a class="eco-item" href="https://wayline.priovex.app" style="border-color:rgba(16,185,129,0.78)">
              <svg width="22" height="22" viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="15" fill="#06121b" stroke="#10b981" stroke-width="3.8"/><path d="M32 10L37.5 25L32 22L26.5 25L32 10Z" fill="#34d399"/><path d="M16 48C22 36 29 36 33 28C36 22 42 22 48 18" stroke="#fbbf24" stroke-width="4.8" stroke-linecap="round"/></svg>
              <div><div style="font-weight:800;font-size:12px">NOMAD <em style="color:#10b981">QUANT</em> (Live)</div><div style="font-size:10px;color:var(--muted)">Route Edge, 214 Hubs &amp; AI-Proof Careers</div></div>
            </a>
            <a class="eco-item" href="https://labs.priovex.app" target="_blank" rel="noopener noreferrer" style="border-color:rgba(96,165,250,0.55)">
              <svg width="22" height="22" viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="15" fill="#090c18" stroke="#38bdf8" stroke-width="3.8"/><polygon points="32,12 50,46 14,46" stroke="#ef4444" stroke-width="4" fill="rgba(56,189,248,0.16)" stroke-linejoin="round"/><circle cx="32" cy="34" r="5" fill="#7dd3fc"/></svg>
              <div><div style="font-weight:800;font-size:12px">PRIOVEX | <em style="color:#ff4d63">LABS</em></div><div style="font-size:10px;color:var(--muted)">LUMAVEX WebGL2, VEXORA Audio &amp; Polyglot</div></div>
            </a>
            <button id="learnAboutHeaderBtn" class="pill primary" type="button" style="width:100%;justify-content:center;margin-top:4px">Learn About PRIOVEX Ecosystem</button>
          </div>
        </div>
        <button id="themeBtn" class="pill" type="button">Theme: Dark</button>
      </div>
    </div>
  </header>

  <nav class="nav-bar" aria-label="Primary Views">
    <button class="nav-btn active" data-view="view-atlas" type="button">1. Atlas &amp; Hiring Map<small>214 Hubs · Zoom Zones · Live Jobs</small></button>
    <button class="nav-btn" data-view="view-advisor" type="button">2. Smart Alternate Advisor<small>En-Route + Regional/National Gems</small></button>
    <button class="nav-btn" data-view="view-careers" type="button">3. Start-From-Scratch Jobs<small>Week-1 Cash &amp; AI-Proof Paths</small></button>
  </nav>

  <h1 class="sr-only">NOMAD QUANT on wayline.priovex.app — 214-Hub Route Safety, Live Hiring &amp; AI-Proof Career Atlas for USA, Canada and Europe</h1>
  <main class="wrap">
    <!-- VIEW 1: 214-HUB INTERACTIVE ATLAS -->
    <section id="view-atlas" class="view active">
      <div class="panel">
        <div class="panel-head">
          <div>
            <div class="panel-title">Live Opportunity &amp; Fresh-Start Atlas <button class="q-help" data-help="nos" type="button" aria-label="Explain Fresh-Start Score">?</button></div>
            <div class="panel-sub">Zoom into any sub-region or search any city, state, county, or trade—tap a dot to inspect exact net-keep math.</div>
          </div>
          <div class="controls" style="margin:0">
            <select id="atlasUrgency" class="field">
              <option value="week1">Need Cash Fast (Week 1 Walk-On)</option>
              <option value="fresh30" selected>Starting Fresh (30–90 Days)</option>
              <option value="skilled">Skilled / Remote Relocation</option>
            </select>
            <select id="atlasMode" class="field">
              <option value="all">Work: On-Site + Remote</option>
              <option value="onsite">On-Site / Trades / Seasonal</option>
              <option value="remote">Remote + 5G/Starlink</option>
            </select>
          </div>
        </div>
        <div id="zoneStrip" class="zone-strip"></div>
        <div class="controls">
          <input id="hubSearchInput" class="field" style="flex:1 1 220px" type="search" placeholder="Filter hubs by city, state, county, country, or trade (e.g. Maine, data center, solar, Alberta, NL)..." />
          <select id="safetyFloorSelect" class="field">
            <option value="0">Safety: All</option>
            <option value="65">Safety &ge; 65</option>
            <option value="75">High Safety &ge; 75</option>
            <option value="82">Ultra-Safe &ge; 82</option>
          </select>
          <span id="hubCountBadge" class="badge b-cyan">214 Hubs</span>
        </div>
        <div class="two-col">
          <div>
            <div class="map-box">
              <svg id="regionMapSvg" class="map-svg" viewBox="0 0 820 450" role="img" aria-label="Interactive Opportunity Map"></svg>
            </div>
            <div class="badges" style="margin-top:8px">
              <span class="badge b-amber">Amber = AI-Proof Trades / Seasonal</span>
              <span class="badge b-cyan">Cyan = AI / Remote Tech Hub</span>
              <span class="badge b-violet">Violet = Dual-Boom (Both)</span>
              <span class="badge">Pulse Ring = High Vacancy Surge <button class="q-help" data-help="pulse" type="button">?</button></span>
            </div>
          </div>
          <div id="hubInspector" class="card">
            <div class="card-title">Tap any dot on the map</div>
            <div class="card-sub">Every metric carries a small ? button showing plain-English definitions, exact formulas, and Dec 2026 official data sources.</div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <div class="panel-title">Top Ranked Hubs in Current View</div>
            <div class="panel-sub" id="listSubtitle">Sorted by MacroVex 5-Pillar Fresh-Start Opportunity Score (NOS)</div>
          </div>
          <button id="syncLiveBtn" class="pill" type="button">Refresh Live Feeds</button>
        </div>
        <div id="corridorCards" class="card-grid"></div>
        <div style="text-align:center;margin-top:12px">
          <button id="loadMoreHubsBtn" class="pill" type="button" style="display:none">Show More Hubs</button>
        </div>
      </div>
    </section>

    <!-- VIEW 2: SMART ALTERNATE ADVISOR (ALL 214 HUBS) -->
    <section id="view-advisor" class="view">
      <div class="panel">
        <div class="panel-head">
          <div>
            <div class="panel-title">Smart Alternate Destination &amp; En-Route Work Advisor <button class="q-help" data-help="advisor" type="button">?</button></div>
            <div class="panel-sub">Searches all 214 hubs across USA, Canada &amp; Europe to find cash stops along your drive plus stronger nearby &amp; national alternates.</div>
          </div>
          <button id="runAdvisorBtn" class="pill primary" type="button">Run Smart Advisor</button>
        </div>
        <div class="controls">
          <select id="advRegionFilter" class="field">
            <option value="ALL">Filter Lists: All 214 Hubs</option>
            <option value="USA">USA Only (114)</option>
            <option value="Canada">Canada Only (35)</option>
            <option value="Europe">Europe Only (65)</option>
          </select>
          <select id="advOrigin" class="field" style="flex:1 1 200px"><option value="">Starting From (Optional — for Work Along the Way)</option></select>
          <select id="advDest" class="field" style="flex:1 1 200px"></select>
        </div>
        <div class="controls">
          <select id="advUrgency" class="field">
            <option value="week1">Urgency: Need Work Immediately</option>
            <option value="fresh30" selected>Starting Over (Next 30–90 Days)</option>
            <option value="skilled">Planning Full Career Move</option>
          </select>
          <select id="advMode" class="field">
            <option value="all">Any Work (On-Site + Remote)</option>
            <option value="onsite">On-Site / Trades / Cash</option>
            <option value="remote">Remote + Connectivity</option>
          </select>
        </div>
        <div style="font-size:11px;font-weight:800;color:var(--muted);margin-bottom:6px">YOUR PERSONAL STRENGTHS (Extra skills never penalize you <button class="q-help" data-help="skills" type="button">?</button>)</div>
        <div id="advisorSliders" class="slider-grid"></div>
      </div>
      <div id="advisorOutput"></div>
    </section>

    <!-- VIEW 3: START-FROM-SCRATCH CAREERS -->
    <section id="view-careers" class="view">
      <div class="panel">
        <div class="panel-head">
          <div>
            <div class="panel-title">Start-From-Scratch &amp; AI-Proof Career Paths <button class="q-help" data-help="insulation" type="button">?</button></div>
            <div class="panel-sub">Prioritizes Day-1 pay, per-diem travel roles, paid apprenticeships, and AI-insulated skills across USA, Canada &amp; Europe.</div>
          </div>
        </div>
        <div class="controls">
          <input id="careerSearch" class="field" style="flex:1 1 200px" type="search" placeholder="Search job, cert, or vibe (e.g. solar, caregiver, CDL, data center, remote)..." />
          <button class="pill active speed-pill" data-speed="ALL" type="button">All Paths</button>
          <button class="pill speed-pill" data-speed="WEEK_1" type="button">Start Week 1 (Walk-On)</button>
          <button class="pill speed-pill" data-speed="MONTH_1_3" type="button">Fast Ticket (1–6 mo)</button>
          <button class="pill speed-pill" data-speed="APPRENTICE" type="button">Paid Apprenticeship</button>
          <button class="pill speed-pill" data-speed="REMOTE_AI" type="button">Remote / AI-Entry</button>
        </div>
        <div id="careerCards" class="card-grid"></div>
      </div>
    </section>
  </main>

  <footer class="eco-strip" aria-label="PRIOVEX Ecosystem">
    <div class="eco-strip-inner">
      <div class="eco-pills">
        <a class="eco-pill-link" href="https://priovex.app" target="_blank" rel="noopener noreferrer" style="background:linear-gradient(180deg, rgba(10,25,46,0.96), rgba(6,14,28,0.98));border-color:rgba(6,214,242,0.78)">
          <svg width="18" height="18" viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="15" fill="#060d1c" stroke="#06d6f2" stroke-width="3.8"/><circle cx="32" cy="32" r="17" stroke="#38bdf8" stroke-width="3"/></svg>
          <span>PRIO<em style="color:#06d6f2">VEX</em>.APP</span>
        </a>
        <a class="eco-pill-link" href="https://crimequant.priovex.app" target="_blank" rel="noopener noreferrer" style="background:linear-gradient(135deg, rgba(42,12,20,0.96), rgba(12,22,48,0.98));border-color:rgba(239,68,68,0.78)">
          <svg width="18" height="18" viewBox="0 0 64 64" fill="none"><path d="M32 4L54 13V31C54 45.5 44.5 56 32 60C19.5 56 10 45.5 10 31V13L32 4Z" fill="#090d18" stroke="#ef4444" stroke-width="3.8"/><circle cx="32" cy="31" r="4.2" fill="#ef4444"/></svg>
          <span>CRIME <em style="color:#ef4444">QUANT</em></span>
        </a>
        <a class="eco-pill-link" href="https://wayline.priovex.app" style="background:linear-gradient(180deg, rgba(8,32,26,0.96), rgba(6,18,16,0.98));border-color:rgba(16,185,129,0.78)">
          <svg width="18" height="18" viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="15" fill="#06121b" stroke="#10b981" stroke-width="3.8"/><path d="M16 48C22 36 29 36 33 28C36 22 42 22 48 18" stroke="#fbbf24" stroke-width="4.8" stroke-linecap="round"/></svg>
          <span>NOMAD <em style="color:#10b981">QUANT</em></span>
        </a>
        <a class="eco-pill-link" href="https://labs.priovex.app" target="_blank" rel="noopener noreferrer" style="background:linear-gradient(135deg, rgba(24,14,34,0.96), rgba(10,17,36,0.98));border-color:rgba(96,165,250,0.74)">
          <svg width="18" height="18" viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="15" fill="#090c18" stroke="#38bdf8" stroke-width="3.8"/><polygon points="32,12 50,46 14,46" stroke="#ef4444" stroke-width="4"/></svg>
          <span>PRIOVEX | <em style="color:#ff4d63">LABS</em></span>
        </a>
      </div>
      <div class="eco-pills">
        <button id="learnAboutFooterBtn" class="pill" type="button">Learn About</button>
        <a class="pill" href="/llms.txt" target="_blank" rel="noopener noreferrer">llms.txt</a>
        <span style="font-size:11px;color:var(--muted)">wayline.priovex.app · v4.0.0</span>
      </div>
    </div>
  </footer>
  <noscript><div style="padding:16px;text-align:center">NOMAD QUANT (wayline.priovex.app) requires JavaScript for interactive 214-hub maps. Explore <a href="https://priovex.app">PRIOVEX.APP</a>, <a href="https://crimequant.priovex.app">CRIME QUANT</a>, and <a href="https://labs.priovex.app">PRIOVEX | LABS</a>.</div></noscript>

  <div id="helpBackdrop" class="help-backdrop" role="dialog" aria-modal="true">
    <div class="help-sheet">
      <div class="card-top">
        <div id="helpTitle" class="panel-title">Metric Explained</div>
        <button id="helpCloseBtn" class="pill" type="button">Got it</button>
      </div>
      <div class="help-k">What It Means (Plain English)</div>
      <p id="helpPlain" class="help-p"></p>
      <div class="help-k">Exact Formula</div>
      <p id="helpFormula" class="help-p"></p>
      <div class="help-k">Official Dec 2026 Data Sources (USA · Canada · Europe)</div>
      <p id="helpSource" class="help-p"></p>
    </div>
  </div>

<script>
(function() {
  const METRIC_HELP = {
    nos: {
      title: "Fresh-Start Opportunity Score (NOS 0–100)",
      plain: "Measures how realistic it is to arrive in this hub, get hired quickly, keep real cash after living costs, and stay safe.",
      formula: "30% Live Hiring Pulse + 25% Real Weekly Cash Kept + 20% Entry Speed & Skill Fit + 15% Safety & Overnight/Living + 10% MacroVex Regional Tailwind.",
      source: "USA: BEA RPP (Dec 10, 2026) & BLS JOLTS Oct 2026 (Dec 1, 2026) | Canada: StatCan JVWS Q3 2026 (Dec 15, 2026) | Europe: Eurostat Q3 2026 jvs_q_r21 (Dec 16, 2026) & UK ONS (Dec 15, 2026)."
    },
    netkeep: {
      title: "Est. Weekly Net Cash Kept",
      plain: "What you pocket per week AFTER taxes and your living setup. Switch between 'Living in Vehicle / Van' (no apartment rent) and 'Starting Fresh (1BR Rent)' in the top bar.",
      formula: "(Local Adjusted Starting Wage × 77% after-tax ÷ 12 − Monthly Living Burn) ÷ 4.33 weeks.",
      source: "BEA Dec 2026 Regional Price Parities (50 states + DC), StatCan COL, Eurostat PPS, local 1BR market rents, and vehicle-dweller burn baselines."
    },
    safety: {
      title: "Safety & Overnight Viability (0–100)",
      plain: "Combines local crime/hazard safety with how practical it is to sleep legally overnight (BLM/USFS public lands, Canadian Crown land, Nordic Allemansratten, or EU aire access).",
      formula: "Vehicle mode: 55% CrimeQuant Safety + 45% Overnight Access. Apartment mode: 75% Safety + 25% Stability.",
      source: "Shared PRIOVEX CrimeQuant Neon Postgres safety feeds + regional public-land/overnight indices."
    },
    vacancy: {
      title: "Official Vacancy Rate & Hiring Pulse",
      plain: "Higher vacancy rates mean employers are short-staffed and far quicker to hire newcomers. For example, Netherlands leads the EU at 4.0% and Alberta/Manitoba surged +14–19% YoY in Q3 2026.",
      formula: "Blends official regional job vacancy rate (%), Location Quotient, YoY hiring acceleration, and live ATS/gov open listings.",
      source: "US BLS JOLTS (4.6% US avg), StatCan Q3 2026 (515.7k vacancies), Eurostat Q3 2026 (EU 1.9%, NL 4.0%, AT 2.8%, DE 2.3%), UK ONS Dec 2026 (2.2%, 704k vacancies)."
    },
    pulse: {
      title: "Pulsing Surge Ring",
      plain: "A pulsing halo flags hubs experiencing BOTH concentrated employer demand (LQ >= 1.55) AND fast year-over-year hiring growth (+7.5% or higher).",
      formula: "Triggers when active Location Quotient >= 1.55 AND YoY Hiring Acceleration >= 7.5%.",
      source: "BLS OEWS/QWI, StatCan sectoral vacancy surges, Eurostat & ONS regional data."
    },
    insulation: {
      title: "AI-Proof Insulation Score (0–100)",
      plain: "How safe a career is from software automation. Hands-on physical work in messy real-world settings and licensed trades score 95–99; routine keyboard/scripted roles score under 30.",
      formula: "100 × (1 − AutomationShare × (1 − 0.60·PhysicalUnstructuredness) × (1 − 0.55·LicenseMoat)).",
      source: "Anthropic Economic Index (empirical automation vs. augmentation) + O*NET 30.3 physical work context & licensing data."
    },
    payback: {
      title: "Payback Clock & Entry Tier (E1–E5)",
      plain: "Months until higher wages pay back any training cost or unpaid study time. E1 = Walk-on / Paid Day 1; E2 = 1–6 mo ticket; E3 = Paid apprenticeship or 2-yr track; E4–E5 = 4-yr+ degree.",
      formula: "(Credential Cost + Opportunity Cost) ÷ Annual Wage Lift. Paid apprenticeships drop opportunity cost near zero.",
      source: "O*NET Job Zones, registered apprenticeship progressions (US IBEW/UA, Canada Red Seal, EU Ausbildung), and trade tuition benchmarks."
    },
    advisor: {
      title: "Smart Alternate Destination Advisor",
      plain: "Scans all 214 hubs to show you cash stops right along your drive, 3 nearby regional alternates that beat your target, and 3 national/continental hidden gems.",
      formula: "Computes corridor detour miles between Origin and Target, compares NOS & weekly net cash delta within 320–450 mi for regional alternates, and ranks top regional gems.",
      source: "Unified NomadQuant × WorkQuant × CrimeQuant × MacroVex shared PRIOVEX database."
    },
    skills: {
      title: "Asymmetric Skill Matching",
      plain: "Extra skills never hurt your score. We measure only how well your strengths cover what a role needs, boosted for immediate Week-1 roles when you need income right now.",
      formula: "Weighted overlap of min(YourSkill, RequiredSkill) ÷ RequiredSkill + Urgency Bonus for Walk-On roles.",
      source: "O*NET 30.3 Core Skill & Work Context vectors."
    }
  };

  const ZONE_DEFS = {
    USA: [
      { id: "ALL", label: "All Lower-48 + AK/HI (114)" },
      { id: "West", label: "West Coast (16)" },
      { id: "Mountain", label: "Mountain West (21)" },
      { id: "Midwest", label: "Midwest (24)" },
      { id: "South", label: "South & Texas (33)" },
      { id: "Northeast", label: "Northeast (15)" },
      { id: "AK_HI", label: "Alaska & Hawaii (5)" },
    ],
    CANADA: [
      { id: "ALL", label: "All Canada (35)" },
      { id: "West", label: "BC & Alberta (12)" },
      { id: "Prairies", label: "Prairies & North (7)" },
      { id: "Central", label: "Ontario & Quebec (10)" },
      { id: "Atlantic", label: "Atlantic Canada (6)" },
    ],
    EUROPE: [
      { id: "ALL", label: "All Europe (65)" },
      { id: "UK_IE", label: "UK & Ireland (10)" },
      { id: "DACH_BNL", label: "DACH & Benelux (19)" },
      { id: "Nordics", label: "Nordics (10)" },
      { id: "West_South", label: "France, Iberia, Italy & GR (14)" },
      { id: "Central_East", label: "Central & Eastern EU (12)" },
    ],
    ALL: [{ id: "ALL", label: "All 214 Hubs (USA · Canada · Europe)" }],
  };

  const SKILL_DEFS = [
    { key: "mech", label: "Hands-On / Mechanical", def: 65 },
    { key: "tech", label: "Tech / Computers / AI", def: 55 },
    { key: "diag", label: "Troubleshooting / Math", def: 65 },
    { key: "care", label: "Caregiving / People", def: 50 },
    { key: "ops",  label: "Driving / Gear / Ops", def: 65 },
    { key: "comm", label: "Team / Client Talk", def: 55 },
    { key: "safe", label: "Safety / Inspection", def: 60 },
    { key: "elec", label: "Electrical / Solar", def: 45 },
  ];

  const state = {
    theme: localStorage.getItem("nq_theme") || "dark",
    region: "USA",
    zone: "ALL",
    housing: "vehicle",
    urgency: "fresh30",
    mode: "all",
    minSafety: 0,
    hubSearch: "",
    visibleLimit: 24,
    speedFilter: "ALL",
    corridors: [],
    allCorridors: [],
    careers: [],
    selectedHubId: null,
    skills: Object.fromEntries(SKILL_DEFS.map(s => [s.key, s.def])),
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtUsd(n) { return "$" + Math.round(Number(n || 0)).toLocaleString(); }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".q-help");
    if (!btn) return;
    e.stopPropagation();
    const info = METRIC_HELP[btn.dataset.help];
    if (!info) return;
    document.getElementById("helpTitle").textContent = info.title;
    document.getElementById("helpPlain").textContent = info.plain;
    document.getElementById("helpFormula").textContent = info.formula;
    document.getElementById("helpSource").textContent = info.source;
    document.getElementById("helpBackdrop").classList.add("open");
  });
  document.getElementById("helpCloseBtn").addEventListener("click", () => document.getElementById("helpBackdrop").classList.remove("open"));
  document.getElementById("helpBackdrop").addEventListener("click", (e) => { if (e.target.id === "helpBackdrop") e.target.classList.remove("open"); });

  function applyTheme(t) {
    state.theme = t;
    document.documentElement.setAttribute("data-theme", t);
    document.getElementById("themeBtn").textContent = "Theme: " + t.charAt(0).toUpperCase() + t.slice(1);
    try { localStorage.setItem("nq_theme", t); } catch (_) {}
  }
  applyTheme(state.theme);
  document.getElementById("themeBtn").addEventListener("click", () => {
    const order = ["dark", "light", "cream"];
    applyTheme(order[(order.indexOf(state.theme) + 1) % order.length]);
  });

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.view).classList.add("active");
    });
  });

  function renderZoneStrip() {
    const defs = ZONE_DEFS[state.region] || ZONE_DEFS.ALL;
    const strip = document.getElementById("zoneStrip");
    strip.innerHTML = defs.map(z =>
      '<button class="pill ' + (state.zone === z.id ? 'active' : '') + ' zone-pill" data-zone="' + esc(z.id) + '" type="button">' + esc(z.label) + '</button>'
    ).join("");
    strip.querySelectorAll(".zone-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.zone = btn.dataset.zone;
        state.visibleLimit = 24;
        renderZoneStrip();
        loadCorridors();
      });
    });
  }

  function getMapBounds(region, zone, list) {
    // Tight geographic viewports so zoomed zones fill the canvas crisply!
    if (region === "USA" && zone === "ALL") return { lonMin: -125.5, lonMax: -66.5, latMin: 24.5, latMax: 49.5, excludeAkHi: true };
    if (region === "USA" && zone === "AK_HI") return { lonMin: -162, lonMax: -130, latMin: 18.0, latMax: 66.5 };
    if (region === "CANADA" && zone === "ALL") return { lonMin: -136, lonMax: -52, latMin: 41.5, latMax: 64.0 };
    if (region === "EUROPE" && zone === "ALL") return { lonMin: -10.5, lonMax: 27.5, latMin: 36.5, latMax: 66.5 };
    if (region === "ALL") return { lonMin: -136, lonMax: 27.5, latMin: 24.0, latMax: 66.5 };
    // Auto-fit bounding box for specific sub-zones
    if (!list.length) return { lonMin: -125, lonMax: -66.5, latMin: 24.5, latMax: 49.5 };
    let lonMin = 999, lonMax = -999, latMin = 999, latMax = -999;
    list.forEach(c => {
      if (c.lon < lonMin) lonMin = c.lon;
      if (c.lon > lonMax) lonMax = c.lon;
      if (c.lat < latMin) latMin = c.lat;
      if (c.lat > latMax) latMax = c.lat;
    });
    const padLon = Math.max(2.2, (lonMax - lonMin) * 0.14);
    const padLat = Math.max(1.6, (latMax - latMin) * 0.16);
    return { lonMin: lonMin - padLon, lonMax: lonMax + padLon, latMin: latMin - padLat, latMax: latMax + padLat };
  }

  function renderMap() {
    const svg = document.getElementById("regionMapSvg");
    const list = state.corridors;
    const b = getMapBounds(state.region, state.zone, list);

    const proj = (c) => {
      // Neat Lower-48 inset box placement for AK & HI when viewing All USA
      if (b.excludeAkHi && c.zone === "AK_HI") {
        if (c.country === "US" && c.lat > 50) {
          return { x: 46 + ((c.lon - (-152)) / ((-132) - (-152))) * 115, y: 360 + ((66 - c.lat) / (66 - 56)) * 68 };
        }
        return { x: 185 + ((c.lon - (-159)) / ((-154) - (-159))) * 60, y: 392 + ((22 - c.lat) / (22 - 19)) * 38 };
      }
      return {
        x: 42 + ((c.lon - b.lonMin) / Math.max(1, b.lonMax - b.lonMin)) * 736,
        y: 34 + ((b.latMax - c.lat) / Math.max(1, b.latMax - b.latMin)) * 382,
      };
    };

    let html = '<g opacity="0.18">';
    for (let gx = 100; gx < 800; gx += 110) html += '<line x1="' + gx + '" y1="15" x2="' + gx + '" y2="435" stroke="currentColor" stroke-dasharray="3 6" stroke-width="0.7" />';
    for (let gy = 70; gy < 420; gy += 85) html += '<line x1="20" y1="' + gy + '" x2="800" y2="' + gy + '" stroke="currentColor" stroke-dasharray="3 6" stroke-width="0.7" />';
    html += '</g>';

    if (b.excludeAkHi) {
      html += '<rect x="30" y="346" width="142" height="90" rx="8" fill="rgba(148,163,184,0.06)" stroke="var(--border)" />';
      html += '<text x="38" y="358" font-size="8.5" font-weight="800" fill="var(--muted)">ALASKA</text>';
      html += '<rect x="178" y="378" width="76" height="58" rx="8" fill="rgba(148,163,184,0.06)" stroke="var(--border)" />';
      html += '<text x="184" y="390" font-size="8.5" font-weight="800" fill="var(--muted)">HAWAII</text>';
    }

    html += '<text x="18" y="22" font-size="11" font-weight="800" fill="var(--muted)">VIEW: ' + esc(state.region) + (state.zone !== "ALL" ? " · " + esc(state.zone) : "") + ' · ' + list.length + ' HUBS</text>';

    // Smart 2D label de-collision: always label selected hub + top-ranked non-overlapping hubs
    const placedLabels = [];
    const canPlaceLabel = (x, y) => {
      for (let i = 0; i < placedLabels.length; i++) {
        if (Math.abs(placedLabels[i].x - x) < 34 && Math.abs(placedLabels[i].y - y) < 16) return false;
      }
      placedLabels.push({ x, y });
      return true;
    };

    // Draw pulse rings first (top 18 surging hubs in view so animation stays clean)
    let pulseCount = 0;
    list.forEach((c) => {
      if (!c.pulsing || pulseCount >= 18) return;
      pulseCount++;
      const p = proj(c);
      const col = c.channel === "AI_TECH" ? "var(--cyan)" : c.channel === "AI_PROOF" ? "var(--amber)" : "var(--violet)";
      const r = Math.max(4.8, Math.min(13, 4 + Math.sqrt(c.activeListings / 110)));
      html += '<circle class="pulse-ring" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (r + 1.5).toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="1.5" />';
    });

    // Reserve label slot for active selected hub first
    const selHub = list.find(x => x.id === state.selectedHubId) || list[0];
    if (selHub) {
      const sp = proj(selHub);
      placedLabels.push({ x: sp.x, y: sp.y - 12 });
    }

    list.forEach((c) => {
      const p = proj(c);
      const isSel = selHub && selHub.id === c.id;
      const col = c.channel === "AI_TECH" ? "var(--cyan)" : c.channel === "AI_PROOF" ? "var(--amber)" : "var(--violet)";
      const r = isSel ? 9.5 : Math.max(4.5, Math.min(11.5, 3.8 + Math.sqrt(c.activeListings / 120)));
      html += '<g class="hub-dot" data-id="' + esc(c.id) + '" style="cursor:pointer">';
      if (isSel) html += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="14" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 2" />';
      html += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + col + '" fill-opacity="' + (isSel ? '1' : '0.82') + '" stroke="#fff" stroke-width="' + (isSel ? '2' : '0.9') + '" />';
      if (isSel || canPlaceLabel(p.x, p.y - r - 4)) {
        html += '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - r - 4).toFixed(1) + '" text-anchor="middle" font-size="' + (isSel ? '10.5' : '8.8') + '" font-weight="800" fill="' + (isSel ? '#fff' : 'currentColor') + '">' + esc(c.id) + '</text>';
      }
      html += '<title>' + esc(c.name) + ' | NOS ' + c.nosScore + ' | ' + fmtUsd(c.netWeekly) + '/wk kept | Safety ' + c.safetyScore + '</title></g>';
    });

    svg.innerHTML = html;
    svg.querySelectorAll(".hub-dot").forEach(el => {
      el.addEventListener("click", () => {
        const hub = state.corridors.find(x => x.id === el.dataset.id);
        if (hub) { state.selectedHubId = hub.id; renderMap(); inspectHub(hub); }
      });
    });
    if (selHub) inspectHub(selHub);
  }

  function pillarBar(lbl, helpKey, val, col) {
    return '<div style="margin-bottom:7px"><div style="display:flex;justify-content:space-between;font-size:11px"><span>' + esc(lbl) + ' <button class="q-help" data-help="' + helpKey + '" type="button">?</button></span><strong>' + val + '</strong></div>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, val) + '%;background:' + col + '"></div></div></div>';
  }

  function inspectHub(c) {
    state.selectedHubId = c.id;
    const liveHtml = (c.liveListings && c.liveListings.length)
      ? '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border)"><div style="font-size:11px;font-weight:800;color:var(--muted);margin-bottom:4px">LIVE LISTINGS RIGHT NOW</div>' +
        c.liveListings.map(j => '<div style="font-size:11px;margin-bottom:3px">→ <a href="' + esc(j.url) + '" target="_blank" rel="noopener noreferrer">' + esc(j.title) + '</a> (' + esc(j.employer) + ' · ' + esc(j.source) + ')</div>').join("") + '</div>'
      : '';

    document.getElementById("hubInspector").innerHTML =
      '<div class="card-top"><div><div class="card-title">' + esc(c.name) + '</div>' +
      '<div class="card-sub">' + esc(c.subregion) + ' · ' + esc(c.season) + ' · RPP ' + c.rpp + ' · Burn ' + fmtUsd(c.monthlyBurn) + '/mo</div></div>' +
      '<span class="badge b-violet">Grade ' + esc(c.grade) + ' · ' + c.nosScore + '</span></div>' +
      '<div class="metrics-row">' +
        '<div class="m-box"><div class="m-lbl">Net/Wk <button class="q-help" data-help="netkeep" type="button">?</button></div><div class="m-val" style="color:var(--emerald)">' + fmtUsd(c.netWeekly) + '</div></div>' +
        '<div class="m-box"><div class="m-lbl">Safety <button class="q-help" data-help="safety" type="button">?</button></div><div class="m-val" style="color:var(--cyan)">' + c.safetyScore + '</div></div>' +
        '<div class="m-box"><div class="m-lbl">Vacancy <button class="q-help" data-help="vacancy" type="button">?</button></div><div class="m-val" style="color:var(--amber)">' + c.vacancyRate + '%</div></div>' +
        '<div class="m-box"><div class="m-lbl">Overnight</div><div class="m-val">' + c.overnightScore + '</div></div>' +
      '</div>' +
      '<div style="margin-top:10px;font-size:12px"><strong>Hiring at Scale:</strong> ' + esc(c.topHiring.join(" · ")) + '</div>' +
      '<div style="margin-top:10px">' +
        pillarBar("Live Hiring Pulse (30%)", "vacancy", c.pillars.liveHiring, "var(--cyan)") +
        pillarBar("Weekly Cash Kept (25%)", "netkeep", c.pillars.nomadNetKeep, "var(--emerald)") +
        pillarBar("Entry Speed & Fit (20%)", "payback", c.pillars.entrySpeedFit, "var(--violet)") +
        pillarBar("Safety & Living (15%)", "safety", c.pillars.safetyOvernight, "var(--amber)") +
        pillarBar("MacroVex Tailwind (10%)", "nos", c.pillars.macroAiWind, "var(--cyan)") +
      '</div>' +
      '<div class="badges">' + (c.quickJobs || []).slice(0, 3).map(r => '<span class="badge b-emerald">' + esc(r.tier) + ' ' + esc(r.title.split(" ").slice(0,3).join(" ")) + ' ~$' + r.estHourly + '/hr</span>').join("") + '</div>' +
      '<div style="margin-top:10px"><button id="sendToAdvisorBtn" class="pill primary" type="button">Find Better Alternates vs ' + esc(c.id) + '</button></div>' + liveHtml;

    document.getElementById("sendToAdvisorBtn").addEventListener("click", () => {
      document.getElementById("advRegionFilter").value = "ALL";
      populateAdvisorDropdowns();
      document.getElementById("advDest").value = c.id;
      document.querySelector('[data-view="view-advisor"]').click();
      runSmartAdvisor();
    });
  }

  function renderCorridorCards() {
    const shown = state.corridors.slice(0, state.visibleLimit);
    document.getElementById("hubCountBadge").textContent = state.corridors.length + " Hubs";
    document.getElementById("listSubtitle").textContent =
      "Showing top " + shown.length + " of " + state.corridors.length + " hubs sorted by Fresh-Start NOS";

    document.getElementById("corridorCards").innerHTML = shown.length
      ? shown.map((c, i) =>
          '<div class="card corridor-pick" data-id="' + esc(c.id) + '" style="cursor:pointer">' +
            '<div class="card-top"><div><div class="card-title">#' + (i + 1) + ' ' + esc(c.name) + '</div>' +
            '<div class="card-sub">' + esc(c.subregion) + ' · ' + esc(c.season) + ' · RPP ' + c.rpp + '</div></div>' +
            '<span class="badge b-violet">' + esc(c.grade) + ' · NOS ' + c.nosScore + '</span></div>' +
            '<div class="metrics-row">' +
              '<div class="m-box"><div class="m-lbl">Net Kept/Wk <button class="q-help" data-help="netkeep" type="button">?</button></div><div class="m-val" style="color:var(--emerald)">' + fmtUsd(c.netWeekly) + '</div></div>' +
              '<div class="m-box"><div class="m-lbl">Vacancy <button class="q-help" data-help="vacancy" type="button">?</button></div><div class="m-val" style="color:var(--cyan)">' + c.vacancyRate + '%</div></div>' +
              '<div class="m-box"><div class="m-lbl">Safety <button class="q-help" data-help="safety" type="button">?</button></div><div class="m-val">' + c.safetyScore + '</div></div>' +
              '<div class="m-box"><div class="m-lbl">Overnight</div><div class="m-val" style="color:var(--amber)">' + c.overnightScore + '</div></div>' +
            '</div>' +
            '<div class="badges">' + c.topHiring.map(t => '<span class="badge">' + esc(t) + '</span>').join("") + '</div>' +
          '</div>'
        ).join("")
      : '<div class="card">No hubs match those filters. Try clearing search or lowering safety floor.</div>';

    const moreBtn = document.getElementById("loadMoreHubsBtn");
    if (state.corridors.length > shown.length) {
      moreBtn.style.display = "inline-flex";
      moreBtn.textContent = "Show More Hubs (" + (state.corridors.length - shown.length) + " remaining)";
    } else {
      moreBtn.style.display = "none";
    }

    document.querySelectorAll(".corridor-pick").forEach(el => {
      el.addEventListener("click", () => {
        const hub = state.corridors.find(x => x.id === el.dataset.id);
        if (hub) { state.selectedHubId = hub.id; renderMap(); inspectHub(hub); window.scrollTo({ top: 0, behavior: "smooth" }); }
      });
    });
  }

  async function loadCorridors() {
    const qs = "?region=" + encodeURIComponent(state.region) +
      "&zone=" + encodeURIComponent(state.zone) +
      "&mode=" + encodeURIComponent(state.mode) +
      "&urgency=" + encodeURIComponent(state.urgency) +
      "&housing=" + encodeURIComponent(state.housing) +
      "&minSafety=" + encodeURIComponent(state.minSafety) +
      "&q=" + encodeURIComponent(state.hubSearch);

    const [regRes, allRes] = await Promise.all([
      fetch("/work/api/corridors" + qs).then(r => r.json()).catch(() => ({ corridors: [] })),
      state.allCorridors.length ? Promise.resolve({ corridors: state.allCorridors }) : fetch("/work/api/corridors?region=ALL").then(r => r.json()).catch(() => ({ corridors: [] })),
    ]);
    state.corridors = regRes.corridors || [];
    if (allRes.corridors && allRes.corridors.length) state.allCorridors = allRes.corridors;
    if (!state.corridors.some(c => c.id === state.selectedHubId)) {
      state.selectedHubId = state.corridors[0] ? state.corridors[0].id : null;
    }
    populateAdvisorDropdowns();
    renderMap();
    renderCorridorCards();
  }

  function populateAdvisorDropdowns() {
    const filterReg = document.getElementById("advRegionFilter").value;
    const origSel = document.getElementById("advOrigin");
    const destSel = document.getElementById("advDest");
    const prevOrig = origSel.value;
    const prevDest = destSel.value;

    origSel.innerHTML = '<option value="">Starting From (Optional — for Work Along the Way)</option>';
    destSel.innerHTML = '';

    const list = state.allCorridors
      .filter(c => filterReg === "ALL" || c.region === filterReg)
      .slice()
      .sort((a, b) => a.region.localeCompare(b.region) || a.name.localeCompare(b.name));

    list.forEach(c => {
      const lbl = "[" + c.region + "] " + c.name;
      const o1 = document.createElement("option"); o1.value = c.id; o1.textContent = lbl; origSel.appendChild(o1);
      const o2 = document.createElement("option"); o2.value = c.id; o2.textContent = lbl; destSel.appendChild(o2);
    });

    if (prevOrig && list.some(c => c.id === prevOrig)) origSel.value = prevOrig;
    else if (list.some(c => c.id === "PHX")) origSel.value = "PHX";

    if (prevDest && list.some(c => c.id === prevDest)) destSel.value = prevDest;
    else if (list.some(c => c.id === "DEN")) destSel.value = "DEN";
    else if (list[0]) destSel.value = list[0].id;
  }

  function buildAdvisorSliders() {
    const wrap = document.getElementById("advisorSliders");
    if (wrap.children.length > 0) return;
    wrap.innerHTML = SKILL_DEFS.map(s =>
      '<div class="slider-card"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700"><span>' + esc(s.label) + '</span><span id="sv_' + s.key + '">' + state.skills[s.key] + '</span></div>' +
      '<input type="range" min="0" max="100" value="' + state.skills[s.key] + '" data-k="' + s.key + '" /></div>'
    ).join("");
    wrap.querySelectorAll("input").forEach(inp => {
      inp.addEventListener("input", () => {
        state.skills[inp.dataset.k] = Number(inp.value);
        document.getElementById("sv_" + inp.dataset.k).textContent = inp.value;
      });
    });
  }

  function altCardHtml(c, tagLabel) {
    const deltaClr = c.nosDelta >= 0 ? "var(--emerald)" : "var(--amber)";
    const sign = c.nosDelta >= 0 ? "+" : "";
    const wSign = c.weeklyDelta >= 0 ? "+" : "";
    return '<div class="card">' +
      '<div class="card-top"><div><div style="font-size:10px;font-weight:800;color:var(--cyan)">' + esc(tagLabel) + '</div><div class="card-title">' + esc(c.name) + '</div>' +
      '<div class="card-sub">' + esc(c.subregion) + (c.distFromTarget != null ? ' · ' + c.distFromTarget + ' mi from target' : '') + '</div></div>' +
      '<span class="badge b-violet">NOS ' + c.nosScore + '</span></div>' +
      '<div class="badges">' +
        '<span class="badge" style="color:' + deltaClr + '">' + sign + c.nosDelta + ' NOS vs Target</span>' +
        '<span class="badge b-emerald">' + fmtUsd(c.netWeekly) + '/wk (' + wSign + fmtUsd(c.weeklyDelta) + ')</span>' +
        '<span class="badge">Safety ' + c.safetyScore + '</span>' +
        '<span class="badge b-amber">Vacancy ' + c.vacancyRate + '%</span>' +
      '</div>' +
      '<div style="font-size:11px;color:var(--muted);margin-top:6px">Hiring: ' + esc(c.topHiring.join(" · ")) + '</div>' +
    '</div>';
  }

  async function runSmartAdvisor() {
    const out = document.getElementById("advisorOutput");
    out.innerHTML = '<div class="panel">Scanning all 214 hubs across USA, Canada &amp; Europe...</div>';
    const res = await fetch("/work/api/smart-advisor", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({
        originId: document.getElementById("advOrigin").value,
        destId: document.getElementById("advDest").value,
        urgency: document.getElementById("advUrgency").value,
        mode: document.getElementById("advMode").value,
        housing: state.housing,
        skills: state.skills,
      }),
    }).then(r => r.json()).catch(() => null);
    if (!res || !res.target) { out.innerHTML = '<div class="panel">Could not compute advisor report.</div>'; return; }

    const t = res.target;
    const enRouteHtml = (res.alongTheWayStops || []).length
      ? '<div class="panel"><div class="panel-title">Work-Along-the-Way Cash Stops (' + esc(res.origin.name) + ' → ' + esc(t.name) + ')</div><div class="panel-sub" style="margin-bottom:10px">High-opportunity stops right along your route so you can earn cash before reaching your destination.</div><div class="three-col">' +
        res.alongTheWayStops.map(s =>
          '<div class="card"><div class="card-top"><div><div class="card-title">' + esc(s.name) + '</div><div class="card-sub">' + s.milesFromOrigin + ' mi out · +' + s.detourMiles + ' mi detour</div></div><span class="badge b-emerald">NOS ' + s.nosScore + '</span></div>' +
          '<div class="badges"><span class="badge b-emerald">' + fmtUsd(s.netWeekly) + '/wk kept</span><span class="badge">Safety ' + s.safetyScore + '</span><span class="badge b-amber">Overnight ' + s.overnightScore + '</span></div>' +
          '<div style="font-size:11px;color:var(--muted);margin-top:6px">' + esc(s.topHiring.join(" · ")) + '</div></div>'
        ).join("") + '</div></div>'
      : '';

    const regHtml = (res.regionalAlternates || []).length
      ? '<div class="panel"><div class="panel-title">Better Regional Alternates Near ' + esc(t.name) + '</div><div class="panel-sub" style="margin-bottom:10px">Same general region, stronger weekly cash kept, safety, or hiring velocity.</div><div class="three-col">' +
        res.regionalAlternates.map((c, i) => altCardHtml(c, "REGIONAL ALTERNATE #" + (i + 1))).join("") + '</div></div>'
      : '';

    const natHtml = (res.nationalAlternates || []).length
      ? '<div class="panel"><div class="panel-title">Top ' + esc(t.region) + ' Hidden Gems</div><div class="panel-sub" style="margin-bottom:10px">Highest-ranked fresh-start hubs anywhere in ' + esc(t.region) + '.</div><div class="three-col">' +
        res.nationalAlternates.map((c, i) => altCardHtml(c, "TOP GEM #" + (i + 1))).join("") + '</div></div>'
      : '';

    const cm = res.careerMatches || {};
    const careersHtml = cm.immediateCash
      ? '<div class="panel"><div class="panel-title">Your Personal Fresh-Start Job Plan for ' + esc(t.name) + '</div><div class="two-col" style="margin-top:10px">' +
        '<div class="card" style="border-color:var(--emerald)"><div style="font-size:10px;font-weight:800;color:var(--emerald)">STEP 1 · IMMEDIATE CASH FLOW</div><div class="card-title">' + esc(cm.immediateCash.title) + '</div><div class="card-sub">Match ' + cm.immediateCash.fitScore + '% · ' + esc(cm.immediateCash.tier) + ' · Payback ' + cm.immediateCash.paybackMonths + ' mo · AI-Proof ' + cm.immediateCash.aiInsulation + '/100</div><div style="font-size:12px;margin-top:6px"><strong>How to Start:</strong> ' + esc(cm.immediateCash.bridgeCert) + '</div></div>' +
        '<div class="card" style="border-color:var(--cyan)"><div style="font-size:10px;font-weight:800;color:var(--cyan)">STEP 2 · HIGH-INCOME AI-PROOF / AI UPGRADE</div><div class="card-title">' + esc(cm.upwardPath.title) + '</div><div class="card-sub">Match ' + cm.upwardPath.fitScore + '% · Real Median ' + fmtUsd(cm.upwardPath.realP50) + ' · AI-Proof ' + cm.upwardPath.aiInsulation + '/100</div><div style="font-size:12px;margin-top:6px"><strong>Bridge:</strong> ' + esc(cm.upwardPath.bridgeCert) + '</div></div>' +
      '</div></div>'
      : '';

    out.innerHTML =
      '<div class="panel" style="border-color:var(--cyan)">' +
        '<div class="card-top"><div><div style="font-size:10px;font-weight:800;color:var(--cyan)">SMART ADVISOR VERDICT (' + esc(res.advisorBrief.engine) + ')</div>' +
        '<div class="panel-title" style="margin-top:3px">' + esc(res.advisorBrief.headline) + '</div>' +
        '<div class="panel-sub" style="margin-top:4px;color:var(--text)">' + esc(res.advisorBrief.strategyNote) + '</div></div>' +
        '<span class="badge b-violet">Target: ' + esc(t.grade) + ' (' + t.nosScore + ')</span></div>' +
      '</div>' + enRouteHtml + regHtml + natHtml + careersHtml;
  }

  async function loadCareers() {
    const q = document.getElementById("careerSearch").value || "";
    const res = await fetch("/work/api/careers?speed=" + encodeURIComponent(state.speedFilter) + "&q=" + encodeURIComponent(q)).then(r => r.json()).catch(() => ({ careers: [] }));
    state.careers = res.careers || [];
    document.getElementById("careerCards").innerHTML = state.careers.map(o => {
      const risk = o.quadrant === "COMPRESSION_ZONE";
      const spdLbl = o.startSpeed === "WEEK_1" ? "Start Week 1" : o.startSpeed === "MONTH_1_3" ? "Fast Ticket (1–6m)" : o.startSpeed === "APPRENTICE" ? "Paid Apprenticeship" : "Remote / AI-Entry";
      return '<div class="card" style="' + (risk ? 'border-color:var(--rose)' : '') + '">' +
        '<div class="card-top"><div><div class="card-title">' + esc(o.title) + '</div>' +
        '<div class="card-sub">' + esc(o.sector) + ' · ' + esc(o.hardGate) + '</div></div>' +
        '<span class="badge ' + (risk ? 'b-rose' : 'b-emerald') + '">' + (risk ? 'AI Risk' : 'AI-Proof ' + o.aiInsulation) + ' <button class="q-help" data-help="insulation" type="button">?</button></span></div>' +
        '<div class="badges">' +
          '<span class="badge b-cyan">' + esc(spdLbl) + '</span>' +
          '<span class="badge b-amber">Tier ' + esc(o.tier) + ' (' + o.paybackMonths + 'm payback) <button class="q-help" data-help="payback" type="button">?</button></span>' +
          (o.housingPerDiem ? '<span class="badge b-emerald">Per Diem / Lodging Common</span>' : '') +
          (o.remoteEligible ? '<span class="badge b-violet">Remote Friendly</span>' : '') +
        '</div>' +
        '<div class="metrics-row">' +
          '<div class="m-box"><div class="m-lbl">Est Hourly</div><div class="m-val" style="color:var(--emerald)">~$' + o.hourlyUsd + '/hr</div></div>' +
          '<div class="m-box"><div class="m-lbl">Real P50</div><div class="m-val">' + fmtUsd(o.realP50) + '</div></div>' +
          '<div class="m-box"><div class="m-lbl">Openings/Yr</div><div class="m-val">' + o.openings.toLocaleString() + '</div></div>' +
          '<div class="m-box"><div class="m-lbl">10y Grow</div><div class="m-val">' + (o.growth10yr > 0 ? "+" : "") + o.growth10yr + '%</div></div>' +
        '</div>' +
        '<div style="font-size:12px;margin-top:8px"><strong>Fastest Way In:</strong> ' + esc(o.bridgeCert) + '</div>' +
      '</div>';
    }).join("");
  }

  let searchTimer = null;
  document.getElementById("regionSelect").addEventListener("change", (e) => {
    state.region = e.target.value; state.zone = "ALL"; state.visibleLimit = 24;
    renderZoneStrip(); loadCorridors();
  });
  document.getElementById("housingSelect").addEventListener("change", (e) => { state.housing = e.target.value; loadCorridors(); });
  document.getElementById("atlasUrgency").addEventListener("change", (e) => { state.urgency = e.target.value; loadCorridors(); });
  document.getElementById("atlasMode").addEventListener("change", (e) => { state.mode = e.target.value; loadCorridors(); });
  document.getElementById("safetyFloorSelect").addEventListener("change", (e) => { state.minSafety = Number(e.target.value || 0); state.visibleLimit = 24; loadCorridors(); });
  document.getElementById("hubSearchInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.hubSearch = e.target.value; state.visibleLimit = 24; loadCorridors(); }, 180);
  });
  document.getElementById("loadMoreHubsBtn").addEventListener("click", () => { state.visibleLimit += 36; renderCorridorCards(); });
  document.getElementById("advRegionFilter").addEventListener("change", populateAdvisorDropdowns);
  document.getElementById("runAdvisorBtn").addEventListener("click", runSmartAdvisor);
  document.getElementById("careerSearch").addEventListener("input", loadCareers);
  document.querySelectorAll(".speed-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".speed-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active"); state.speedFilter = btn.dataset.speed; loadCareers();
    });
  });
  document.getElementById("syncLiveBtn").addEventListener("click", async (e) => {
    e.target.textContent = "Syncing 214 Hubs...";
    await fetch("/work/api/cron-sync", { method: "POST" }).catch(() => null);
    e.target.textContent = "Refresh Live Feeds";
    loadCorridors();
  });

  // Ecosystem Popover & Learn About Dossier Modal (bound once at boot)
  const ecoPopBtn = document.getElementById("ecoPopBtn");
  const ecoPopover = document.getElementById("ecoPopover");
  ecoPopBtn.addEventListener("click", (e) => { e.stopPropagation(); ecoPopover.classList.toggle("open"); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".eco-pop-wrap")) ecoPopover.classList.remove("open"); });

  function openLearnAboutModal() {
    ecoPopover.classList.remove("open");
    document.getElementById("helpTitle").textContent = "PRIOVEX Ecosystem Dossier (v4.0.0)";
    document.getElementById("helpPlain").textContent = "NOMAD QUANT (live at wayline.priovex.app) shares real-time MacroVex economic regimes from priovex.app and live regional safety feeds from crimequant.priovex.app over a unified Cloudflare D1 + Neon Postgres backbone.";
    document.getElementById("helpFormula").textContent = "4 Unified Platforms: PRIOVEX.APP (Markets & GEX) · CRIME QUANT (Safety, Scanners & Live TV) · NOMAD QUANT at wayline.priovex.app (214 Hubs, En-Route Work & AI-Proof Careers) · PRIOVEX | LABS (LUMAVEX, VEXORA & Polyglot).";
    document.getElementById("helpSource").textContent = "Canonical Live URL: https://wayline.priovex.app | 214 calibrated hubs (114 USA across all 50 states + DC, 35 Canada, 65 Europe across 27 countries) | Dec 2026 BEA, BLS, StatCan, Eurostat & UK ONS baselines.";
    document.getElementById("helpBackdrop").classList.add("open");
  }
  document.getElementById("learnAboutHeaderBtn").addEventListener("click", openLearnAboutModal);
  document.getElementById("learnAboutFooterBtn").addEventListener("click", openLearnAboutModal);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  // Deep-link hydration from NomadQuant Route Edge (/ -> /work?region=...&housing=...&origin=...&dest=...&theme=...&tab=advisor)
  const urlP = new URLSearchParams(window.location.search);
  const qTheme = urlP.get("theme");
  if (qTheme && ["dark", "light", "cream"].includes(qTheme)) applyTheme(qTheme);
  const qReg = (urlP.get("region") || "").toUpperCase();
  if (["USA", "CANADA", "EUROPE", "ALL"].includes(qReg)) {
    state.region = qReg;
    document.getElementById("regionSelect").value = qReg;
  }
  const qHouse = (urlP.get("housing") || "").toLowerCase();
  if (["vehicle", "apartment"].includes(qHouse)) {
    state.housing = qHouse;
    document.getElementById("housingSelect").value = qHouse;
  }

  function fuzzyMatchHubId(queryStr) {
    if (!queryStr || !state.allCorridors.length) return "";
    const raw = String(queryStr).trim().toUpperCase();
    const exact = state.allCorridors.find(c => c.id === raw);
    if (exact) return exact.id;
    const low = raw.toLowerCase();
    const cityToken = low.split(",")[0].split("-")[0].trim();
    const byName = state.allCorridors.find(c =>
      c.name.toLowerCase().includes(cityToken) ||
      (cityToken.length >= 4 && c.subregion.toLowerCase().includes(cityToken))
    );
    return byName ? byName.id : "";
  }

  renderZoneStrip();
  buildAdvisorSliders();
  loadCorridors().then(() => {
    const qOrig = fuzzyMatchHubId(urlP.get("origin"));
    const qDest = fuzzyMatchHubId(urlP.get("dest"));
    if (qOrig) document.getElementById("advOrigin").value = qOrig;
    if (qDest) {
      document.getElementById("advDest").value = qDest;
      if (state.corridors.some(c => c.id === qDest)) {
        state.selectedHubId = qDest;
        renderMap();
      }
    }
    if (urlP.get("tab") === "advisor") {
      const advBtn = document.querySelector('[data-view="view-advisor"]');
      if (advBtn) advBtn.click();
    }
    runSmartAdvisor();
  });
  loadCareers();
})();
</script>
</body>
</html>`;
}
