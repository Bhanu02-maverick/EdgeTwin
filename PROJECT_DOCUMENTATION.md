# EdgeTwin

## AI Powered Predictive Maintenance for Industrial Machinery

**Project:** EdgeTwin  
**Theme:** Industrial Edge AI, Predictive Maintenance, Digital Twin, Industry 4.0  
**Event:** Tata Technologies InnoVent 2026  
**Architecture:** React + Express + MongoDB + Machine Learning + Socket.IO + Machine Simulator  
**Purpose:** Help industrial teams predict machine failures before they happen, reduce downtime, and improve maintenance planning.

---

## Cover Summary

EdgeTwin is an enterprise-style Industry 4.0 platform for AI-powered predictive maintenance of industrial machinery. It connects simulated machine telemetry, backend APIs, MongoDB persistence, machine learning predictions, real-time Socket.IO updates, interactive dashboards, digital twin visualization, alerts, maintenance workflows, reports, and an AI maintenance copilot into one integrated system.

The project is designed to demonstrate how a manufacturing organization can move from reactive or fixed-schedule maintenance toward data-driven predictive maintenance.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Real World Problem Statement](#2-real-world-problem-statement)
3. [Features](#3-features)
4. [Technology Stack](#4-technology-stack)
5. [Folder Structure](#5-folder-structure)
6. [Important Files](#6-important-files)
7. [System Architecture](#7-system-architecture)
8. [Architecture Diagrams](#8-architecture-diagrams)
9. [Complete Flow of Execution](#9-complete-flow-of-execution)
10. [Machine Prediction Flow](#10-machine-prediction-flow)
11. [AI Copilot Flow](#11-ai-copilot-flow)
12. [Digital Twin Flow](#12-digital-twin-flow)
13. [Dashboard Flow](#13-dashboard-flow)
14. [Database Design](#14-database-design)
15. [API Documentation](#15-api-documentation)
16. [Socket.IO Events](#16-socketio-events)
17. [Authentication Flow](#17-authentication-flow)
18. [Machine Learning Module](#18-machine-learning-module)
19. [Simulator](#19-simulator)
20. [Error Handling](#20-error-handling)
21. [Security](#21-security)
22. [Performance](#22-performance)
23. [Complete Request Lifecycle](#23-complete-request-lifecycle)
24. [Complete Execution Flow](#24-complete-execution-flow)
25. [Demo Walkthrough](#25-demo-walkthrough)
26. [Possible Interview Questions](#26-possible-interview-questions)
27. [Future Scope](#27-future-scope)
28. [Troubleshooting Guide](#28-troubleshooting-guide)
29. [Conclusion](#29-conclusion)

---

# 1. Project Overview

## What Is EdgeTwin?

EdgeTwin is a full-stack predictive maintenance platform for industrial machinery. It collects machine sensor data, stores it in MongoDB, sends relevant telemetry to a machine learning prediction service, receives failure predictions, generates alerts, updates dashboards in real time, and helps maintenance teams take action.

In simple terms:

> EdgeTwin watches machines, understands their health, predicts problems early, and helps teams prevent breakdowns.

## What Problem Does It Solve?

Industrial machines such as pumps, motors, compressors, conveyor drives, CNC machines, and hydraulic systems can fail unexpectedly. When a critical machine fails, production may stop. This can cause:

- Unplanned downtime
- High repair costs
- Missed production targets
- Safety risks
- Poor asset utilization
- Emergency maintenance pressure

EdgeTwin reduces these risks by using live sensor data and ML prediction to identify early warning signs.

## Why Predictive Maintenance Is Important

Traditional maintenance often happens after a machine fails or after a fixed time interval. Predictive maintenance improves this by using data to decide when maintenance is actually needed.

Predictive maintenance helps industries:

- Detect faults earlier
- Reduce unplanned downtime
- Plan maintenance better
- Improve machine life
- Optimize spare parts inventory
- Increase production reliability
- Improve safety

## Why Industries Need This

Manufacturing companies operate complex plants with many machines. Human operators cannot continuously inspect every machine manually. A digital system can monitor machines continuously, detect abnormal behavior, and guide engineers toward the right action.

EdgeTwin represents the type of intelligent reliability platform used in Industry 4.0 environments.

---

# 2. Real World Problem Statement

## Current Maintenance Methods

Industrial maintenance is commonly handled in three ways:

| Method | Explanation | Limitation |
|---|---|---|
| Reactive Maintenance | Repair after breakdown | Downtime has already happened |
| Preventive Maintenance | Service machines on fixed schedule | May over-maintain healthy machines or miss early failures |
| Predictive Maintenance | Use data and ML to predict failures | Requires telemetry, models, and software integration |

## Reactive Maintenance

Reactive maintenance means fixing the machine only after it breaks. This is simple but risky. It usually causes unplanned downtime and emergency repairs.

Example:

> A pump bearing fails during production. The line stops. Engineers rush to diagnose and repair it.

## Preventive Maintenance

Preventive maintenance means servicing a machine after a fixed number of days or operating hours. It is better than reactive maintenance, but it is not always efficient.

Example:

> A motor is serviced every 30 days even if it is healthy.

## Predictive Maintenance

Predictive maintenance uses sensor data such as vibration, temperature, current, RPM, and pressure to estimate machine health and failure probability.

Example:

> Vibration and temperature begin increasing. The ML model predicts high bearing failure risk. Maintenance is scheduled before breakdown.

## Why Predictive Maintenance Is Better

Predictive maintenance is better because it is based on actual machine condition rather than guesswork.

Benefits:

- Maintenance happens when needed
- Failures are caught early
- Production planning improves
- Cost is reduced
- Engineers receive data-backed recommendations

## How EdgeTwin Solves This

EdgeTwin solves the problem by connecting:

1. Machine telemetry generation
2. Backend ingestion
3. MongoDB storage
4. ML prediction
5. Alert generation
6. Socket.IO real-time events
7. Dashboard visualization
8. Maintenance workflow
9. Reports
10. AI Copilot assistance

---

# 3. Features

## Feature Summary

| Feature | Purpose | Inputs | Outputs | Benefits |
|---|---|---|---|---|
| Dashboard | Operations overview | Machines, sensors, predictions, alerts | KPIs, charts, heatmap | Fast executive view |
| Machine Management | View machine registry | Machine records | Table, detail pages | Organized asset tracking |
| Live Monitoring | Track real-time telemetry | Sensor readings | Cards, charts, stream status | Immediate visibility |
| Digital Twin | Visualize machine health | Machine, sensors, predictions | SVG machine diagnostics | Intuitive fault understanding |
| Predictive Analytics | Show ML risk | Prediction collection | Risk charts, radar, explanation | Better decision making |
| Alerts Center | Manage alerts | Alert records | Severity cards | Prioritized action |
| Maintenance Center | Plan work | Maintenance tasks | Timeline, assignments | Faster maintenance response |
| Reports | Generate summaries | Backend reports | Report metadata, charts | Shareable insights |
| AI Copilot | Ask maintenance questions | User prompt, machine data | Natural language answer | Guided troubleshooting |
| Settings | Configure platform | Thresholds, API settings | Saved settings | Operational control |
| Authentication | Secure access | Email/password | JWT token | Protected platform |
| Notifications | Inform users | Backend events | UI notifications | Faster awareness |
| Socket.IO | Real-time updates | Backend events | Live frontend updates | No manual refresh |
| Machine Simulator | Generate telemetry | Randomized machine state | Sensor payloads | Demo data source |
| ML Prediction | Predict failure | Sensor features | Failure probability, health score, RUL | Predictive intelligence |

## Dashboard

**Purpose:**  
The dashboard acts as the industrial command center.

**Inputs:**

- Machines
- Sensor readings
- Predictions
- Alerts
- Maintenance tasks
- Notifications

**Outputs:**

- Machine counts
- Health score
- Failure predictions
- Energy analytics
- Machine heatmap
- Top risk assets
- Live alerts
- Event timeline

**Benefits:**

- Judges and engineers can understand plant health quickly.
- It shows the end-to-end system working.
- It looks like an enterprise operations dashboard.

## Machine Management

**Purpose:**  
Track all machines connected to the platform.

**Inputs:**

- Machine name
- Type
- Location
- Status
- Health score
- Failure probability

**Outputs:**

- Searchable machine table
- Status badges
- Machine detail navigation

**Benefits:**

- Helps maintenance teams find and inspect assets quickly.

## Live Monitoring

**Purpose:**  
Show sensor telemetry in near real time.

**Inputs:**

- Temperature
- Humidity
- Current
- Voltage
- RPM
- Vibration
- Pressure
- Energy
- Frequency

**Outputs:**

- Sensor cards
- Live trend charts
- Packet count
- Stream state
- Sensor health

**Benefits:**

- Operators can watch live machine condition.
- Real-time telemetry proves backend and Socket.IO integration.

## Digital Twin

**Purpose:**  
Provide a visual representation of machine components and their health.

**Inputs:**

- Machine status
- Health score
- Failure probability
- Sensor readings
- Prediction data

**Outputs:**

- SVG machine visualization
- Animated motor/fan/shaft/current flow
- Clickable component diagnostics
- Component status colors

**Benefits:**

- Makes complex telemetry easy to understand visually.
- Strong showcase page for judges.

## Predictive Analytics

**Purpose:**  
Display ML results and risk analysis.

**Inputs:**

- Prediction records
- Failure probability
- Health score
- Confidence
- Risk level
- Remaining useful life

**Outputs:**

- Risk KPIs
- Prediction history
- Radar chart
- ML explanation

**Benefits:**

- Shows why a machine is risky.
- Helps teams plan maintenance using data.

## Alerts Center

**Purpose:**  
Central place for generated alerts.

**Inputs:**

- Alert title
- Severity
- Description
- Machine ID
- Status

**Outputs:**

- Alert cards
- Resolve action
- Search/filter

**Benefits:**

- Helps engineers prioritize critical issues.

## Maintenance Center

**Purpose:**  
Plan and track maintenance tasks.

**Inputs:**

- Task title
- Machine
- Engineer
- Due date
- Status

**Outputs:**

- Maintenance table
- Timeline
- Engineer assignment

**Benefits:**

- Converts predictions into actionable work.

## Reports

**Purpose:**  
Generate report records and show report previews.

**Inputs:**

- Report type
- Machine data
- Prediction data
- Maintenance data

**Outputs:**

- Report ID
- Download URL metadata
- Preview charts

**Benefits:**

- Useful for management review, plant audits, and demo storytelling.

## AI Copilot

**Purpose:**  
Provide a conversational assistant for maintenance questions.

**Inputs:**

- User prompt
- Machine risk data
- Latest alert
- Latest prediction

**Outputs:**

- Explanation
- Recommendations
- Contextual answer

**Benefits:**

- Helps users understand failures without manually reading every chart.

## Settings

**Purpose:**  
Configure the platform.

**Inputs:**

- Profile settings
- Notification preferences
- ML thresholds
- API URLs
- Security options

**Outputs:**

- Saved settings
- Updated configuration

**Benefits:**

- Makes the project feel like a real operational platform.

---

# 4. Technology Stack

| Layer | Technology | Why It Was Selected |
|---|---|---|
| Frontend | React 19 | Component-based UI, reusable views, strong ecosystem |
| Build Tool | Vite | Fast local development and optimized builds |
| Styling | Tailwind CSS | Rapid, consistent, responsive design |
| Routing | React Router DOM | Client-side protected routing |
| API Client | Axios | Centralized HTTP requests and JWT interceptor |
| Data Fetching | TanStack Query | Caching, loading states, invalidation |
| Forms | React Hook Form | Efficient form handling |
| Charts | Recharts | Dashboard-friendly chart components |
| Animation | Framer Motion | Smooth enterprise UI transitions |
| Icons | React Icons | Professional iconography |
| Backend | Node.js + Express | REST API, middleware ecosystem, scalable service layer |
| Database | MongoDB | Flexible document storage for telemetry and predictions |
| ODM | Mongoose | Schemas, validation, relationships |
| Authentication | JWT + bcryptjs | Stateless auth and password hashing |
| Real-Time | Socket.IO | Live updates between backend and frontend |
| ML API | Flask + scikit-learn | Python ML model serving |
| Simulator | Node.js | Telemetry generation and backend posting |
| Logging | Winston + Morgan | Application and HTTP logs |
| Security | Helmet, CORS, validation | Safer API surface |
| Deployment | Docker / Docker Compose | Container-based deployment path |

---

# 5. Folder Structure

## Root Folder

```text
D:\EdgeTwin
├── src
├── backend
├── Machine
├── ML
├── dist
├── node_modules
├── Dockerfile
├── docker-compose.yml
├── package.json
├── vite.config.js
├── tailwind.config.js
└── PROJECT_DOCUMENTATION.md
```

## Frontend: `src/`

| Folder | Purpose |
|---|---|
| `components/` | Reusable UI components |
| `components/cards/` | Machine, alert, and sensor cards |
| `components/charts/` | Recharts wrappers |
| `components/common/` | Buttons, badges, modals, meters, pagination |
| `components/feedback/` | Loader, skeleton, error boundary |
| `components/layout/` | Sidebar, navbar, footer, breadcrumbs |
| `context/` | Auth, toast, and app state providers |
| `hooks/` | React Query hooks and realtime hook |
| `layouts/` | Auth and dashboard layouts |
| `mocks/` | Demo fallback data files |
| `pages/` | Main route pages |
| `routes/` | React Router definitions and protected routes |
| `services/` | API service layer |
| `styles/` | Tailwind global CSS |
| `utils/` | Helper functions |

## Backend: `backend/`

| Folder | Purpose |
|---|---|
| `controllers/` | Request handlers |
| `routes/` | API route definitions |
| `models/` | Mongoose schemas |
| `middlewares/` | Auth, validation, error handling |
| `config/` | MongoDB connection |
| `services/` | ML integration, telemetry pipeline, mapping |
| `repositories/` | Repository pattern base class |
| `socket/` | Socket.IO initialization and event emission |
| `jobs/` | Seed and scheduled jobs |
| `utils/` | Logger and async helpers |
| `logs/` | Runtime logs |
| `uploads/` | File upload target |

## Machine: `Machine/`

| File | Purpose |
|---|---|
| `Machine.js` | Machine class and sensor value randomization |
| `index.js` | Runs simulator loop |
| `api.js` | Posts telemetry to backend |
| `package.json` | Simulator dependencies/scripts |

## ML: `ML/Tata Hackathon/`

| File | Purpose |
|---|---|
| `predict.py` | Flask prediction API |
| `train_failure_model.py` | Failure model training |
| `train_rul_model.py` | RUL model training |
| `failure_prediction_model.pkl` | Trained failure model |
| `rul_prediction_model.pkl` | Trained RUL model |
| `model_columns.pkl` | Feature column order |
| `predictive_maintenance_v3.csv` | Dataset |
| `requirements.txt` | Python dependencies |

---

# 6. Important Files

## Frontend Files

| File | Purpose | Interaction |
|---|---|---|
| `src/main.jsx` | React entry point | Mounts providers and routes |
| `src/routes/AppRoutes.jsx` | Defines app routes | Connects pages and layouts |
| `src/routes/ProtectedRoute.jsx` | Protects authenticated pages | Uses AuthContext |
| `src/context/AuthContext.jsx` | Auth state and login/logout | Uses auth service and session storage |
| `src/services/api.js` | Axios instance | Adds JWT token to requests |
| `src/services/socketService.js` | Socket.IO client wrapper | Connects frontend to realtime backend |
| `src/hooks/useRealtimeUpdates.js` | Realtime invalidation | Refreshes React Query cache on Socket.IO events |
| `src/pages/Dashboard.jsx` | Operations dashboard | Uses `/api/dashboard` |
| `src/pages/MachineDetails.jsx` | Machine intelligence profile | Uses `/api/machines/:id` |
| `src/pages/DigitalTwin.jsx` | Interactive SVG machine | Uses machine and live sensor APIs |
| `src/pages/LiveMonitoring.jsx` | Live telemetry page | Uses `/api/sensors/live` |
| `src/pages/Copilot.jsx` | AI maintenance assistant | Uses `/api/chat` mapped to copilot backend |
| `src/pages/Reports.jsx` | Reports page | Uses `/api/report` |

## Backend Files

| File | Purpose | Interaction |
|---|---|---|
| `backend/server.js` | Backend entry point | Creates HTTP server and Socket.IO |
| `backend/src/app.js` | Express app config | Middleware, routes, error handling |
| `backend/src/config/db.js` | MongoDB connection | Uses Mongoose |
| `backend/src/socket/index.js` | Socket.IO setup | Emits realtime events |
| `backend/src/services/sensorPipelineService.js` | Main telemetry pipeline | Saves sensors, calls ML, creates alerts |
| `backend/src/services/mlService.js` | ML API client | Calls Flask `/predict`, logs real/fallback mode |
| `backend/src/controllers/dashboardController.js` | Dashboard data aggregation | Queries multiple collections |
| `backend/src/controllers/machineController.js` | Machine CRUD/details | Combines machine, sensor, prediction, alert data |
| `backend/src/middlewares/authMiddleware.js` | JWT protection | Verifies token |
| `backend/src/jobs/seed.js` | Demo seed data | Creates baseline records |

## ML Files

| File | Purpose | Interaction |
|---|---|---|
| `predict.py` | Flask model server | Receives backend prediction request |
| `failure_prediction_model.pkl` | Failure classifier | Produces prediction/probability |
| `rul_prediction_model.pkl` | RUL model | Predicts remaining useful life |
| `model_columns.pkl` | Feature alignment | Ensures request matches training columns |

## Simulator Files

| File | Purpose | Interaction |
|---|---|---|
| `Machine.js` | Defines sensor behavior | Used by simulator loop |
| `index.js` | Generates repeated readings | Calls `api.js` |
| `api.js` | Posts telemetry | Sends to `/api/sensors` |

---

# 7. System Architecture

EdgeTwin follows a layered architecture.

```text
Frontend
  ↓
Backend API
  ↓
MongoDB
  ↓
ML Prediction Service
  ↓
Backend Processing
  ↓
Socket.IO Events
  ↓
Frontend Live Update
```

## Why Each Layer Exists

| Layer | Responsibility |
|---|---|
| Frontend | User interface, dashboards, digital twin, charts |
| Backend | Business logic, APIs, auth, ML integration, events |
| MongoDB | Persistent storage |
| ML Service | Predict failure, health score, confidence, RUL |
| Machine Simulator | Generates telemetry for demo/testing |
| Socket.IO | Pushes live updates without refresh |

## Why Layers Are Separated

Separation improves:

- Maintainability
- Scalability
- Testing
- Security
- Deployment flexibility
- Team collaboration

For example, the frontend does not directly access MongoDB. It calls backend APIs. This protects the database and keeps business rules centralized.

---

# 8. Architecture Diagrams

## High Level Architecture

```mermaid
flowchart TD
    User[User / Engineer / Judge] --> Frontend[React Frontend]
    Frontend --> API[Express Backend API]
    Simulator[Machine Simulator] --> API
    API --> Mongo[(MongoDB)]
    API --> ML[Flask ML Prediction API]
    ML --> API
    API --> Socket[Socket.IO Server]
    Socket --> Frontend
    Frontend --> Dashboard[Dashboard]
    Frontend --> Twin[Digital Twin]
    Frontend --> Reports[Reports]
    Frontend --> Copilot[AI Copilot]
```

## Backend Architecture

```mermaid
flowchart TD
    Routes[Routes] --> Controllers[Controllers]
    Controllers --> Services[Services]
    Services --> Models[Mongoose Models]
    Models --> Mongo[(MongoDB)]
    Services --> ML[ML API]
    Services --> Socket[Socket.IO]
    Middlewares[Auth / Validation / Error Middleware] --> Routes
    Logger[Winston + Morgan] --> Controllers
```

## Frontend Architecture

```mermaid
flowchart TD
    App[main.jsx] --> Providers[Auth / Toast / Query Providers]
    Providers --> Routes[React Router]
    Routes --> Layouts[Layouts]
    Layouts --> Pages[Pages]
    Pages --> Hooks[Custom Query Hooks]
    Hooks --> Services[API Services]
    Services --> Backend[Express API]
    SocketClient[Socket Service] --> Hooks
    Hooks --> Cache[React Query Cache]
```

## Database Flow

```mermaid
flowchart LR
    UserAction[User Action] --> API[Backend API]
    Simulator[Simulator Data] --> API
    API --> Machines[(Machines)]
    API --> Sensors[(SensorReadings)]
    API --> Predictions[(Predictions)]
    API --> Alerts[(Alerts)]
    API --> Maintenance[(MaintenanceTasks)]
    API --> Reports[(Reports)]
    API --> Conversations[(AIConversations)]
```

## Prediction Pipeline

```mermaid
flowchart TD
    Sensor[Sensor Reading] --> Backend[POST /api/sensors]
    Backend --> StoreSensor[Store SensorReading]
    StoreSensor --> ML[POST /predict]
    ML --> Result[Prediction Result]
    Result --> StorePrediction[Store Prediction]
    StorePrediction --> UpdateMachine[Update Machine Health]
    UpdateMachine --> AlertCheck{Failure Probability > Threshold?}
    AlertCheck -->|Yes| CreateAlert[Create Alert]
    AlertCheck -->|No| NoAlert[No Alert]
    CreateAlert --> Socket[Emit alert-generated]
    UpdateMachine --> Socket
    Socket --> UI[Frontend Updates]
```

## Socket.IO Flow

```mermaid
sequenceDiagram
    participant Backend
    participant Socket as Socket.IO
    participant Frontend
    participant ReactQuery as React Query

    Backend->>Socket: emit sensor-update
    Socket->>Frontend: receive sensor-update
    Frontend->>ReactQuery: invalidate sensors/dashboard
    ReactQuery->>Backend: refetch API data
    Backend-->>ReactQuery: updated JSON
    ReactQuery-->>Frontend: re-render UI
```

## Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant MongoDB

    User->>Frontend: Enters email/password
    Frontend->>Backend: POST /api/auth/login
    Backend->>MongoDB: Find user
    MongoDB-->>Backend: User record
    Backend->>Backend: Compare hashed password
    Backend-->>Frontend: JWT token + user
    Frontend->>Frontend: Store token
    Frontend->>Backend: API request with Bearer token
    Backend->>Backend: Verify token
    Backend-->>Frontend: Protected data
```

---

# 9. Complete Flow of Execution

## User Opens Website

1. User visits the frontend URL.
2. Vite serves the React application.
3. `src/main.jsx` mounts React.
4. Providers are initialized:
   - QueryClientProvider
   - BrowserRouter
   - ToastProvider
   - AuthProvider
   - AppStateProvider
5. Routes are loaded from `AppRoutes.jsx`.

## Authentication

1. User opens `/login`.
2. Login form sends credentials to `/api/auth/login`.
3. Backend checks MongoDB user.
4. Password is compared using bcrypt.
5. JWT token is returned.
6. Frontend stores token in session storage.
7. Protected dashboard routes become accessible.

## Dashboard Loading

1. User navigates to `/`.
2. `Dashboard.jsx` calls `useDashboard()`.
3. `useDashboard()` calls `dashboardService.getOverview()`.
4. Axios sends `GET /api/dashboard`.
5. Backend aggregates:
   - Machines
   - Alerts
   - Predictions
   - Maintenance
   - Sensor readings
6. Dashboard renders KPIs, charts, heatmap, alerts, and timeline.

## Real-Time Updates

1. Dashboard layout calls `useRealtimeUpdates()`.
2. Frontend connects to Socket.IO.
3. Backend emits events after telemetry/prediction/alert updates.
4. Frontend invalidates React Query caches.
5. Pages refetch fresh backend data.

---

# 10. Machine Prediction Flow

## Detailed Steps

1. Machine simulator creates a machine object.
2. Every few seconds, sensor values are updated.
3. Sensor payload is sent to:

```http
POST /api/sensors
```

4. Backend receives telemetry.
5. Backend ensures a matching machine exists.
6. Backend saves the reading in `SensorReadings`.
7. Backend maps telemetry to ML feature names.
8. Backend calls:

```http
POST /predict
```

9. ML service returns:
   - prediction
   - failure probability
   - health score
   - risk level
   - confidence
   - RUL
10. Backend saves a `Prediction`.
11. Backend updates the `Machine` health fields.
12. Backend checks alert threshold.
13. If threshold is exceeded, backend creates an `Alert`.
14. Backend emits Socket.IO events.
15. Frontend updates dashboard, machine detail, live monitoring, and digital twin.

```mermaid
sequenceDiagram
    participant Sim as Machine Simulator
    participant API as Backend API
    participant DB as MongoDB
    participant ML as ML API
    participant Socket as Socket.IO
    participant UI as Frontend

    Sim->>API: POST /api/sensors
    API->>DB: Save SensorReading
    API->>ML: POST /predict
    ML-->>API: Prediction result
    API->>DB: Save Prediction
    API->>DB: Update Machine
    API->>DB: Create Alert if needed
    API->>Socket: Emit realtime events
    Socket-->>UI: Live update
```

---

# 11. AI Copilot Flow

The AI Copilot is an API-backed assistant that uses available platform data to answer maintenance questions.

## Flow

1. User types a question in the Copilot page.
2. Frontend sends prompt to backend.
3. Backend fetches current machine risk, latest alert, and latest prediction.
4. Backend creates a context-aware response.
5. Conversation is stored in `AIConversations`.
6. Frontend displays the answer.

```mermaid
flowchart TD
    Prompt[User Question] --> Frontend[Copilot UI]
    Frontend --> Backend[POST /api/copilot]
    Backend --> Machines[(Machines)]
    Backend --> Alerts[(Alerts)]
    Backend --> Predictions[(Predictions)]
    Backend --> Conversation[(AIConversations)]
    Backend --> Response[Assistant Response]
    Response --> Frontend
```

## Example Questions

- Why is CNC-24 unhealthy?
- Explain vibration anomaly.
- Predict next failure.
- Generate maintenance report.
- Schedule maintenance.
- Which machine needs immediate attention?

---

# 12. Digital Twin Flow

The Digital Twin page visually represents machine components and their status.

## Flow

1. User opens Digital Twin page.
2. Frontend fetches machine list.
3. Frontend fetches live sensors.
4. User selects a machine.
5. SVG machine is rendered.
6. Component colors are based on machine health and risk.
7. Critical components blink.
8. Moving parts animate.
9. User clicks a component.
10. Diagnostic panel shows:
    - health
    - status
    - telemetry
    - failure probability
    - maintenance context

```mermaid
flowchart TD
    MachineSelection[Machine Selection] --> MachineData[Machine API Data]
    MachineData --> SVG[SVG Digital Twin]
    SensorData[Live Sensor Data] --> SVG
    Prediction[Prediction Data] --> ComponentHealth[Component Health]
    ComponentHealth --> Animation[Color / Glow / Blink]
    Animation --> Diagnostics[Clickable Diagnostics]
```

---

# 13. Dashboard Flow

## Where Dashboard Data Comes From

| Dashboard Element | Backend Source | Collection |
|---|---|---|
| Total Machines | `/api/dashboard` | Machines |
| Healthy Machines | Aggregated machine status | Machines |
| Warning Machines | Aggregated machine status | Machines |
| Critical Machines | Aggregated machine status | Machines |
| Offline Machines | Aggregated machine status | Machines |
| Predictions Today | Recent predictions | Predictions |
| Maintenance Scheduled | Open tasks | MaintenanceTasks |
| Average Health Score | Machine health values | Machines |
| Health Trend | Prediction history | Predictions |
| Fleet Status | Machine status counts | Machines |
| Energy Analytics | Sensor readings | SensorReadings |
| Failure Distribution | Prediction probability ranges | Predictions |
| Machine Heatmap | Machine risk/health | Machines |
| Live Alerts Feed | Recent alerts | Alerts |
| Event Timeline | Sensors, predictions, alerts, maintenance | Multiple collections |

```mermaid
flowchart LR
    Dashboard --> Machines[(Machines)]
    Dashboard --> Sensors[(SensorReadings)]
    Dashboard --> Predictions[(Predictions)]
    Dashboard --> Alerts[(Alerts)]
    Dashboard --> Maintenance[(MaintenanceTasks)]
```

---

# 14. Database Design

## Collections

### Users

**Purpose:** Store user accounts.

| Field | Meaning |
|---|---|
| name | User full name |
| email | Login email |
| password | Hashed password |
| role | Admin, Operator, Maintenance Engineer, Viewer |

**Relationships:**  
Users can be linked to reports, conversations, and audit logs.

### Machines

**Purpose:** Store industrial machine registry.

| Field | Meaning |
|---|---|
| code | Unique machine code |
| name | Machine name |
| type | Machine type |
| category | Equipment category |
| location | Plant/line location |
| status | Healthy, Warning, Critical, Offline |
| healthScore | Latest health score |
| failureProbability | Latest failure probability |
| confidence | Latest ML confidence |
| remainingUsefulLife | RUL text |
| components | Digital twin component status |

**Relationships:**  
Referenced by sensors, predictions, alerts, and maintenance tasks.

### SensorReadings

**Purpose:** Store telemetry.

| Field | Meaning |
|---|---|
| machine | Machine reference |
| machineId | Machine code |
| temperature | Motor temperature |
| humidity | Environment humidity |
| voltage | Voltage |
| current | Current |
| rpm | Rotational speed |
| vibration | Vibration |
| pressure | Pressure |
| energy | Energy consumption |
| frequency | Electrical frequency |
| timestamp | Reading time |

### Predictions

**Purpose:** Store ML prediction results.

| Field | Meaning |
|---|---|
| machine | Machine reference |
| machineId | Machine code |
| prediction | 0 or 1 |
| failureProbability | Failure probability percent |
| healthScore | Health score |
| riskLevel | Low, Medium, High, Critical |
| confidence | Model confidence |
| rul | Remaining useful life |
| explanation | Explanation strings |
| sourceReading | Related sensor reading |

### Alerts

**Purpose:** Store alert records.

| Field | Meaning |
|---|---|
| machine | Machine reference |
| machineId | Machine code |
| title | Alert title |
| description | Alert details |
| severity | Critical, Warning, Information |
| status | Open, Read, Resolved |

### MaintenanceTasks

**Purpose:** Store maintenance work.

| Field | Meaning |
|---|---|
| machine | Machine reference |
| machineId | Machine code |
| title | Task name |
| engineer | Assigned engineer |
| status | Upcoming, In Progress, Completed |
| due | Due date/time |
| detail | Work details |

### Reports

**Purpose:** Store generated report metadata.

| Field | Meaning |
|---|---|
| type | Report type |
| status | Generated status |
| payload | Report input |
| downloadUrl | Download reference |
| createdBy | User reference |

### AIConversations

**Purpose:** Store copilot conversations.

| Field | Meaning |
|---|---|
| user | User reference |
| messages | Conversation messages |
| references | Related machine/alert data |

### Notifications

**Purpose:** Store user/system notifications.

| Field | Meaning |
|---|---|
| title | Notification title |
| message | Notification message |
| type | info, warning, critical |
| read | Read state |

### Plants

**Purpose:** Store plant metadata.

| Field | Meaning |
|---|---|
| name | Plant name |
| location | Plant location |
| code | Plant code |

### Settings

**Purpose:** Store platform configuration.

| Field | Meaning |
|---|---|
| key | Setting key |
| value | Setting data |

### AuditLogs

**Purpose:** Store system actions.

| Field | Meaning |
|---|---|
| actor | User reference |
| action | Action name |
| entity | Entity type |
| entityId | Entity ID |
| metadata | Additional details |

---

# 15. API Documentation

## API Base URL

```text
http://localhost:5000
```

## Authentication APIs

### POST `/api/auth/login`

| Item | Details |
|---|---|
| Purpose | Login user |
| Auth Required | No |

Example request:

```json
{
  "email": "demo@edgetwin.ai",
  "password": "demo1234"
}
```

Example response:

```json
{
  "token": "jwt-token",
  "user": {
    "name": "Aarav Mehta",
    "email": "demo@edgetwin.ai",
    "role": "Admin"
  }
}
```

Possible errors:

| Status | Meaning |
|---|---|
| 401 | Invalid credentials |
| 422 | Validation failed |

### POST `/api/auth/register`

Creates a new user.

### GET `/api/auth/profile`

Returns authenticated user profile.

Requires:

```http
Authorization: Bearer <token>
```

## Dashboard APIs

### GET `/api/dashboard`

Returns dashboard KPIs, charts, alerts, timeline, heatmap, maintenance, and system health.

## Machine APIs

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/machines` | List machines |
| GET | `/api/machines/:id` | Get machine details |
| POST | `/api/machines` | Create machine |
| PUT | `/api/machines/:id` | Update machine |
| DELETE | `/api/machines/:id` | Delete machine |

Example response:

```json
{
  "id": "machine-01",
  "name": "Industrial Pump M-01",
  "status": "Critical",
  "healthScore": 41,
  "failureProbability": 58
}
```

## Sensor APIs

### POST `/api/sensors`

Receives telemetry and runs prediction pipeline.

Example request:

```json
{
  "machineId": 1,
  "temperature": 84,
  "humidity": 51,
  "voltage": 221,
  "current": 15.8,
  "rpm": 1370,
  "vibration": 6.8,
  "pressure": 36
}
```

Example response:

```json
{
  "message": "Telemetry processed",
  "reading": {},
  "prediction": {},
  "alert": {}
}
```

### GET `/api/sensors/live`

Returns latest sensor cards and trend chart data.

### GET `/api/sensors/:machineId`

Returns sensor history for one machine.

## Prediction APIs

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/predict` | Create prediction from telemetry |
| GET | `/api/predictions` | Get prediction dashboard data |
| GET | `/api/predictions/:machineId` | Get prediction history |

## Alert APIs

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/alerts` | List alerts |
| POST | `/api/alerts` | Create alert |
| PATCH | `/api/alerts/:id` | Update alert |
| DELETE | `/api/alerts/:id` | Delete alert |

## Maintenance APIs

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/maintenance` | List tasks |
| POST | `/api/maintenance` | Create task |
| PATCH | `/api/maintenance/:id` | Update task |
| DELETE | `/api/maintenance/:id` | Delete task |

## Report APIs

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/report` | Generate report metadata |
| GET | `/api/report/:id` | Get report |

## Copilot APIs

### POST `/api/copilot`

Accepts a prompt and returns an assistant response.

Example:

```json
{
  "message": "Which machine needs immediate attention?"
}
```

## Notification APIs

### GET `/api/notifications`

Returns latest notifications.

## Settings APIs

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/settings` | Read settings |
| PUT | `/api/settings` | Update settings |

## Health API

### GET `/health`

Returns backend health.

Example:

```json
{
  "status": "ok",
  "service": "edgetwin-backend"
}
```

---

# 16. Socket.IO Events

| Event | Emitted By | Received By | Purpose |
|---|---|---|---|
| `sensor-update` | Backend | Frontend | New telemetry received |
| `prediction-update` | Backend | Frontend | New ML prediction stored |
| `machine-status` | Backend | Frontend | Machine health/status changed |
| `alert-generated` | Backend | Frontend | Alert created |
| `notification` | Backend | Frontend | General notification |
| `maintenance-created` | Backend | Frontend | Maintenance task created |

## Example Event Payloads

### `sensor-update`

```json
{
  "machineId": "machine-01",
  "reading": {},
  "cards": []
}
```

### `prediction-update`

```json
{
  "machineId": "machine-01",
  "failureProbability": 58.5,
  "healthScore": 41.5,
  "riskLevel": "High"
}
```

### `alert-generated`

```json
{
  "title": "Industrial Pump M-01 failure probability is 58.5%",
  "severity": "Warning"
}
```

---

# 17. Authentication Flow

## JWT Explained Simply

JWT means JSON Web Token. It is a signed token that proves the user is logged in.

Flow:

1. User logs in.
2. Backend validates email and password.
3. Backend creates JWT.
4. Frontend stores JWT.
5. Future API calls include:

```http
Authorization: Bearer <token>
```

6. Backend middleware verifies token.
7. Protected API returns data.

## Password Hashing

Passwords are not stored directly. They are hashed using bcrypt.

This means even if someone accesses the database, the real password is not visible.

## Role Based Access

Roles include:

- Admin
- Operator
- Maintenance Engineer
- Viewer

These roles can be used to restrict sensitive operations.

---

# 18. Machine Learning Module

## Purpose

The ML module predicts machine health from telemetry.

## Input Features

| Feature | Meaning |
|---|---|
| machine_type | Type of machine |
| vibration_rms | Vibration level |
| temperature_motor | Motor temperature |
| current_phase_avg | Average current |
| pressure_level | Pressure |
| rpm | Rotational speed |
| hours_since_maintenance | Time since last maintenance |
| ambient_temp | Surrounding temperature |

## Output Fields

| Field | Meaning |
|---|---|
| prediction | 0 for no failure, 1 for likely failure |
| failure_probability | Probability of failure |
| health_score | 100 minus failure probability |
| risk_level | Low, Medium, High, Critical |
| confidence | Model confidence |
| rul | Remaining useful life |

## Beginner-Friendly Mathematics

The model receives sensor values and compares them with patterns learned during training.

If vibration, temperature, current, and other values look similar to past failure cases, failure probability increases.

Health score is calculated as:

```text
Health Score = 100 - Failure Probability
```

Example:

```text
Failure Probability = 58.5
Health Score = 41.5
```

## Real ML Verification

The model was verified with:

```json
{
  "machine_type": "Pump",
  "vibration_rms": 4.2,
  "temperature_motor": 68.5,
  "current_phase_avg": 12.4,
  "pressure_level": 31.8,
  "rpm": 1450,
  "hours_since_maintenance": 180,
  "ambient_temp": 29
}
```

Response:

```json
{
  "confidence": 58.5,
  "failure_probability": 58.5,
  "health_score": 41.5,
  "prediction": 1,
  "risk_level": "High",
  "rul": 6
}
```

---

# 19. Simulator

## Purpose

The Machine simulator provides live sensor data when physical machines are not connected.

## How It Works

1. Creates five machine objects.
2. Every few seconds, updates sensor values.
3. Generates realistic random fluctuations.
4. Sends telemetry to backend:

```http
POST /api/sensors
```

## Example Telemetry

```json
{
  "machineId": 1,
  "temperature": 45.22,
  "humidity": 54.56,
  "voltage": 218.54,
  "current": 8.45,
  "rpm": 1438,
  "vibration": 1.21
}
```

## Why Simulator Is Useful

- Demonstrates real-time ingestion
- Tests backend pipeline
- Populates MongoDB
- Triggers predictions and alerts
- Supports demo without physical hardware

---

# 20. Error Handling

## Backend Error Handling

The backend includes:

- Global 404 handler
- Global error middleware
- Async handler wrapper
- Express validation
- Mongoose validation
- Winston logging
- Morgan HTTP logs

## HTTP Codes

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Created |
| 204 | Deleted/no content |
| 400 | Bad request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not found |
| 422 | Validation failed |
| 500 | Server error |

## ML Fallback

The backend logs prediction source clearly:

- `REAL ML MODEL`
- `FALLBACK MODE`

Fallback is used only when ML API cannot be reached.

---

# 21. Security

| Security Feature | Purpose |
|---|---|
| JWT | Authenticates API calls |
| bcryptjs | Hashes passwords |
| Helmet | Adds secure HTTP headers |
| CORS | Controls frontend access |
| dotenv | Keeps secrets out of code |
| Express Validator | Validates input |
| Protected Routes | Prevents unauthorized frontend access |
| Role Field | Supports RBAC |

## Environment Variables

Examples:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/edgetwin
JWT_SECRET=edgetwin-local-dev-secret
ML_API_URL=http://127.0.0.1:5001/predict
ALERT_FAILURE_THRESHOLD=65
```

---

# 22. Performance

## Frontend Performance

| Feature | Benefit |
|---|---|
| Lazy loading | Loads pages only when needed |
| React Query | Caches API data |
| Socket invalidation | Updates only relevant queries |
| Reusable components | Reduces duplicated rendering logic |
| Vite build | Optimized production bundle |

## Backend Performance

| Feature | Benefit |
|---|---|
| Mongoose indexes | Faster machine/time queries |
| Compression | Smaller API responses |
| Repository/service split | Cleaner maintainability |
| Socket.IO | Push updates instead of polling |
| Aggregation in dashboard controller | Centralized dashboard response |

---

# 23. Complete Request Lifecycle

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant MongoDB
    participant ML
    participant Socket

    User->>Frontend: Opens Dashboard
    Frontend->>Backend: GET /api/dashboard
    Backend->>MongoDB: Query machines, alerts, predictions
    MongoDB-->>Backend: Data
    Backend-->>Frontend: Dashboard JSON
    Frontend-->>User: Render dashboard

    User->>Frontend: Simulator sends data in background
    Frontend-->>User: UI remains open
    Backend->>MongoDB: Save sensor reading
    Backend->>ML: POST /predict
    ML-->>Backend: Prediction result
    Backend->>MongoDB: Save prediction and alert
    Backend->>Socket: Emit realtime events
    Socket-->>Frontend: sensor-update / prediction-update
    Frontend->>Backend: Refetch affected APIs
    Backend-->>Frontend: Updated data
    Frontend-->>User: UI updates automatically
```

Line-by-line:

1. User opens the dashboard.
2. Frontend requests dashboard data.
3. Backend queries MongoDB.
4. MongoDB returns records.
5. Backend sends JSON.
6. React renders dashboard.
7. Simulator posts sensor data.
8. Backend stores telemetry.
9. Backend calls ML model.
10. ML returns prediction.
11. Backend stores prediction and alert.
12. Backend emits Socket.IO events.
13. Frontend receives events.
14. React Query refetches data.
15. UI updates without page refresh.

---

# 24. Complete Execution Flow

```mermaid
flowchart TD
    Start[Application Startup] --> Mongo[MongoDB Connection]
    Mongo --> Backend[Express Backend Starts]
    Backend --> Socket[Socket.IO Initialized]
    Socket --> React[React Frontend Starts]
    React --> Login[User Login]
    Login --> Dashboard[Dashboard Loads]
    Backend --> Simulator[Machine Simulator Streams Data]
    Simulator --> Sensors[Sensor Data Stored]
    Sensors --> Prediction[ML Prediction]
    Prediction --> Alerts[Alerts Generated]
    Alerts --> Maintenance[Maintenance Workflow]
    Maintenance --> Reports[Reports]
    Reports --> Copilot[AI Copilot]
    Copilot --> Dashboard
```

---

# 25. Demo Walkthrough

## Recommended Demo Order

### 1. Start With the Problem

Speaking point:

> Industrial downtime is expensive. EdgeTwin predicts machine failures before they happen by combining telemetry, ML, digital twin visualization, alerts, and maintenance workflows.

### 2. Show Login

Open:

```text
http://127.0.0.1:5173/login
```

Explain:

- Secure JWT login
- Role-based architecture
- Protected routes

### 3. Show Dashboard

Click Dashboard.

Explain:

- Total machines
- Health score
- Critical machines
- Machine heatmap
- Energy analytics
- Failure distribution
- Live alerts
- Event timeline

Judges should notice:

- It looks like an enterprise command center.
- It is not a static dashboard.

### 4. Run Simulator

Start simulator:

```powershell
cd D:\EdgeTwin\Machine
npm.cmd start
```

Explain:

- Machines generate telemetry continuously.
- Data flows to backend.
- Backend stores it and calls ML.

### 5. Show Live Monitoring

Explain:

- Sensor cards update.
- Charts show telemetry.
- Socket.IO removes need for refresh.

### 6. Show Machine Details

Click a machine.

Explain:

- Current sensors
- Health score
- Failure probability
- ML explanation
- Maintenance recommendation
- Repair checklist

### 7. Show Digital Twin

Explain:

- Components change color based on machine condition.
- Bearing can blink when critical.
- Animated fan/shaft/current flow shows operation.
- Clicking components opens diagnostics.

### 8. Show Alerts and Maintenance

Explain:

- Predictions become alerts.
- Alerts become maintenance actions.
- Maintenance tasks can be assigned.

### 9. Show Reports

Explain:

- Reports can be generated for machines, plants, predictions, risk, and maintenance.

### 10. Show AI Copilot

Ask:

```text
Which machine needs immediate attention?
```

Explain:

- Copilot reads latest machine risk, alerts, and predictions.
- It helps engineers understand what to do next.

---

# 26. Possible Interview Questions

## 1. What is EdgeTwin?

EdgeTwin is an AI-powered predictive maintenance platform for industrial machinery. It uses sensor telemetry, ML predictions, MongoDB storage, real-time Socket.IO events, dashboards, digital twin visualization, alerts, maintenance workflows, reports, and an AI copilot.

## 2. What problem does EdgeTwin solve?

It helps reduce unplanned downtime by predicting machine failures before they happen.

## 3. What is predictive maintenance?

Predictive maintenance uses machine condition data and analytics to estimate when a machine may fail, so maintenance can be planned early.

## 4. How is predictive maintenance different from preventive maintenance?

Preventive maintenance happens on a fixed schedule. Predictive maintenance happens based on actual machine condition.

## 5. What is the high-level architecture?

Frontend sends requests to backend. Backend stores data in MongoDB, calls ML service, emits Socket.IO events, and frontend updates live.

## 6. Why did you use React?

React is good for building reusable, interactive UI components such as dashboards, cards, charts, and digital twin panels.

## 7. Why did you use Express?

Express provides a simple and flexible backend framework for REST APIs, middleware, authentication, and integration with MongoDB and ML services.

## 8. Why MongoDB?

MongoDB stores flexible machine, sensor, alert, prediction, and report documents. It is suitable for telemetry-heavy applications.

## 9. What is Socket.IO used for?

Socket.IO pushes real-time updates such as new sensor readings, predictions, alerts, and machine status changes to the frontend.

## 10. What is JWT?

JWT is a signed token used for stateless authentication. The frontend sends it with API requests.

## 11. How are passwords secured?

Passwords are hashed using bcrypt before storage.

## 12. How does the simulator work?

It creates machine objects, randomizes sensor values, and posts telemetry to the backend every few seconds.

## 13. How does the ML model receive data?

Backend maps sensor data to ML feature names and sends it to the Flask `/predict` endpoint.

## 14. What does the ML model return?

It returns prediction, failure probability, health score, confidence, risk level, and RUL.

## 15. What is RUL?

RUL means Remaining Useful Life. It estimates how long a machine can operate before maintenance or failure.

## 16. What happens after prediction?

The prediction is saved, machine health is updated, alerts may be generated, and Socket.IO events are emitted.

## 17. How is an alert generated?

If failure probability exceeds the configured threshold, backend creates an alert record.

## 18. How does the dashboard update automatically?

Socket.IO events trigger React Query invalidation, which refetches API data.

## 19. What is the Digital Twin?

It is an SVG-based visual representation of a machine and its components with live status and telemetry.

## 20. Why use a digital twin?

It makes machine health easier to understand visually and supports component-level diagnostics.

## 21. What is React Query used for?

React Query handles API fetching, caching, loading states, and cache invalidation.

## 22. What is Axios used for?

Axios is used for HTTP requests and adding JWT authorization headers.

## 23. What is the role of the backend service layer?

The service layer contains business logic such as ML calls, telemetry processing, and data mapping.

## 24. What is the repository pattern?

It separates database access logic from controllers and services.

## 25. How is error handling implemented?

There is global Express error middleware, 404 handling, validation, logging, and normalized API responses.

## 26. How is validation handled?

Express Validator validates important request fields such as login and registration input.

## 27. What is Helmet?

Helmet sets secure HTTP headers for the Express app.

## 28. What is CORS?

CORS controls which frontend origins can call the backend API.

## 29. What is Winston used for?

Winston logs backend events and errors to console and files.

## 30. What is Morgan used for?

Morgan logs HTTP requests.

## 31. How are reports generated?

Frontend sends report type to backend, backend creates a report document and returns metadata.

## 32. How does AI Copilot work?

The copilot endpoint reads current machine, prediction, and alert data and returns a contextual maintenance response.

## 33. How would you deploy this system?

Use Docker/Docker Compose or deploy services separately: frontend, backend, MongoDB, and ML API.

## 34. What are the main collections?

Users, Machines, SensorReadings, Predictions, Alerts, MaintenanceTasks, Reports, AIConversations, Notifications, Plants, Settings, AuditLogs.

## 35. How do you avoid frontend mock data?

Use `VITE_ENABLE_MOCKS=false` and connect frontend services to real backend APIs.

## 36. How is fallback prediction handled?

Backend logs `FALLBACK MODE` only when ML API is unreachable. When ML works, it logs `REAL ML MODEL`.

## 37. What makes this Industry 4.0?

It combines connected telemetry, predictive analytics, digital twin visualization, real-time updates, and intelligent maintenance decisions.

## 38. How can this be connected to real IoT devices?

Replace the simulator with MQTT/HTTP ingestion from edge devices or PLC gateways.

## 39. What is the biggest technical challenge?

Integrating frontend, backend, database, simulator, ML model, and Socket.IO into one reliable workflow.

## 40. What future improvements would you add?

Cloud deployment, real IoT integration, advanced generative AI, computer vision inspection, predictive scheduling, and edge device support.

---

# 27. Future Scope

## Real IoT Sensor Integration

Connect actual PLCs, vibration sensors, temperature sensors, and current sensors using MQTT, OPC-UA, or industrial gateways.

## Cloud Deployment

Deploy on AWS, Azure, or GCP with managed MongoDB and container orchestration.

## Edge Devices

Run inference near machines using edge devices to reduce latency.

## Advanced Digital Twin

Upgrade SVG twin to 3D using Three.js or CAD-based models.

## Drone Inspection

Use drones to inspect inaccessible industrial assets.

## Computer Vision

Detect leaks, cracks, overheating, or unsafe conditions using camera feeds.

## Generative AI

Use a full LLM backend to generate advanced repair plans, SOPs, and root cause analysis.

## Predictive Scheduling

Automatically schedule maintenance based on machine risk, engineer availability, spare parts, and production plans.

## Spare Parts Optimization

Predict which parts will be needed and maintain inventory accordingly.

---

# 28. Troubleshooting Guide

## MongoDB Not Running

Symptoms:

- Backend cannot connect
- API requests fail
- Seed script fails

Fix:

```powershell
mongod
```

or start MongoDB service from Windows Services.

## Backend Offline

Symptoms:

- Frontend API errors
- Dashboard not loading

Fix:

```powershell
cd D:\EdgeTwin\backend
npm.cmd start
```

Check:

```text
http://localhost:5000/health
```

## Frontend Offline

Fix:

```powershell
cd D:\EdgeTwin
npm.cmd run dev
```

Open:

```text
http://127.0.0.1:5173
```

## ML Server Offline

Symptoms:

- Backend logs `FALLBACK MODE`

Fix:

```powershell
cd "D:\EdgeTwin\ML\Tata Hackathon"
python predict.py
```

If `python` is not on PATH, install Python or use the correct Python executable path.

## Simulator Not Sending Data

Fix:

```powershell
cd D:\EdgeTwin\Machine
npm.cmd start
```

Confirm backend URL in `Machine/api.js`:

```text
http://localhost:5000/api/sensors
```

## Socket.IO Disconnected

Check:

- Backend is running
- Frontend `.env` points to backend
- Browser console has no CORS errors

## Login Fails

Run seed:

```powershell
cd D:\EdgeTwin\backend
npm.cmd run seed
```

Use:

```text
demo@edgetwin.ai
demo1234
```

## Frontend Build Fails

Run:

```powershell
cd D:\EdgeTwin
npm.cmd install
npm.cmd run build
```

## Backend Dependencies Missing

Run:

```powershell
cd D:\EdgeTwin\backend
npm.cmd install
```

---

# 29. Conclusion

EdgeTwin is a complete Industry 4.0 predictive maintenance platform that demonstrates how industrial telemetry can be transformed into actionable maintenance intelligence.

The system integrates:

- React frontend
- Express backend
- MongoDB database
- Machine simulator
- Flask ML prediction service
- Socket.IO real-time updates
- JWT authentication
- Digital twin visualization
- Alerts and maintenance workflows
- Reports
- AI maintenance copilot

The project shows a realistic enterprise workflow:

```text
Sensor Data -> Backend -> MongoDB -> ML Prediction -> Alert -> Socket.IO -> Dashboard -> Maintenance -> Reports -> Copilot
```

For Tata Technologies InnoVent 2026, EdgeTwin demonstrates not only technical implementation but also an understanding of real industrial reliability challenges. It is designed to look and behave like professional software used in manufacturing, smart factories, and asset reliability teams.

