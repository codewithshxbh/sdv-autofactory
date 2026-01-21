# SDV AutoFactory  
One-Click Requirement to Running Software-Defined Vehicle System

SDV AutoFactory is an Agentic GenAI-powered software factory that converts a plain-English vehicle feature requirement into a complete, runnable Software-Defined Vehicle (SDV) backend system — including microservices, APIs, simulator, prediction engine, and a live dashboard.

---

## The Big Idea

Instead of building one SDV application, this project builds a system that builds SDV applications.

You provide a requirement. The system automatically generates the entire backend architecture.

---

## What Makes This Unique?

- System generator, not just an application
- Full regeneration when requirements change
- Automatic creation of microservices
- Built-in vehicle data simulator
- Prediction service for health and alerts
- Unified dashboard backend API
- Live React dashboard
- Clear separation of design-time and run-time

---

## System Architecture

**Design-time:**

Factory UI / API  
→ Orchestrator (system generator)  
→ Generated microservices

**Run-time:**

Vehicle Simulator  
→ Generated microservices  
→ Dashboard Backend (aggregation API)  
→ React Dashboard UI

---

## Project Structure

```
sdv-autofactory/
├── orchestrator/           # Software factory (generates the system)
├── generated-services/     # Auto-generated SDV microservices
├── simulator/              # Vehicle data simulator
├── dashboard-backend/      # Aggregation API for UI
├── dashboard-frontend/     # React dashboard
└── README.md
```

---

## Components Explained

### Orchestrator (Design-Time)

- Accepts a plain English requirement
- Generates:
  - Microservices
  - APIs
  - Code structure
- Used only when generating or regenerating the system

### Generated Services (Run-Time)

- BatteryService  
- TyreService  
- SpeedService  
- PredictionService  

Each service:
- Exposes REST APIs
- Stores live state
- Receives updates from the simulator

### PredictionService

- Calls other services
- Produces:
  - Alerts
  - Overall health status

### Vehicle Simulator

- Continuously sends simulated data:
  - Speed
  - Battery
  - Tyre pressure

### Dashboard Backend

- Single aggregation endpoint:
  ```
  GET /dashboard
  ```
- Collects data from all services

### React Dashboard

- Live UI showing:
  - Battery
  - Tyre
  - Speed
  - Alerts
  - Overall health

---

## How To Run The System

### Step 1: Generate the System (Design-Time)

```bash
cd orchestrator
npm install
npm start
```

In another terminal:

```powershell
Invoke-RestMethod -Uri "http://localhost:4000/generate-system" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"requirement":"Build vehicle health system"}'
```

After generation, stop the orchestrator.

### Step 2: Start Generated Services (Run-Time)

In four terminals:

```bash
cd generated-services/BatteryService
npm install
npm start
```

```bash
cd generated-services/TyreService
npm install
npm start
```

```bash
cd generated-services/SpeedService
npm install
npm start
```

```bash
cd generated-services/PredictionService
npm install
npm start
```

### Step 3: Start Vehicle Simulator

```bash
node simulator/vehicleSimulator.js
```

### Step 4: Start Dashboard Backend

```bash
cd dashboard-backend
npm start
```

### Step 5: Start React Dashboard

```bash
cd dashboard-frontend
npm install
npm start
```

Open in browser:
```
http://localhost:3000
```

---

## How To Explain This Project (One Paragraph)

This project demonstrates a software factory that automatically converts a natural language requirement into a complete Software-Defined Vehicle backend system. Instead of manually building services, APIs, and integrations, the system generates the entire architecture automatically. This mirrors real SDV development workflows where multiple vehicle variants and features require rapid system generation and regeneration.

---

## Why This Is Industry-Relevant

- SDV programs require rapid creation of new feature variants
- Manual backend development does not scale
- This approach demonstrates automated, template-driven, AI-assisted SDV system generation
- Reduces development time from days to minutes

---

## Technology Stack

- Node.js
- Express
- React
- REST APIs
- Microservice architecture
- Template-based code generation

---

## License

MIT
