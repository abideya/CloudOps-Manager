# ☁️ CloudOps Manager
### Centralized Cloud Infrastructure Management, Monitoring & Incident Management Platform

<p align="center">
  <strong>One Platform. Complete Infrastructure Visibility. Smarter Operations.</strong>
</p>

<p align="center">
  A centralized web-based platform designed to manage cloud projects, servers, applications, infrastructure monitoring, and operational incidents through a unified interface.
</p>

---

## Table of Contents

- [Overview](#-overview)
- [Business Context](#-business-context)
- [Project Objectives](#-project-objectives)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Infrastructure Simulation](#-infrastructure-simulation)
- [Monitoring and Alerting Workflow](#-monitoring-and-alerting-workflow)
- [User Roles and Permissions](#-user-roles-and-permissions)
- [Technology Stack](#-technology-stack)
- [Database Overview](#-database-overview)
- [Project Structure](#-project-structure)
- [Security and Quality](#-security-and-quality)
- [Deployment Architecture](#-deployment-architecture)
- [UML Diagrams](#-uml-diagrams)
- [Installation and Usage](#-installation-and-usage)
- [Team](#-team)

---

## Overview

**CloudOps Manager** is a cloud infrastructure management and monitoring platform that provides organizations with a centralized environment to manage their IT resources and monitor the health of their infrastructure.

In modern IT environments, organizations frequently operate multiple projects across different servers, Virtual Private Servers (VPS), Virtual Machines (VMs), and cloud providers. Managing these resources independently makes it difficult to maintain visibility, track application deployments, monitor resource consumption, and respond efficiently to incidents.

CloudOps Manager addresses these challenges by bringing infrastructure inventory, monitoring, alert management, and project administration together in one unified platform.

Through an interactive dashboard, users can visualize infrastructure performance, monitor CPU and RAM utilization, track server availability, manage applications, and detect operational incidents.

The platform follows a modular full-stack architecture based on a REST API, a web frontend, and a relational database.

###  Vision

Provide a unified, secure, and scalable environment that simplifies cloud operations and improves infrastructure visibility, reliability, and operational efficiency.

---

## Business Context

Organizations managing distributed infrastructure often face several operational challenges:

- **Infrastructure fragmentation:** Server information is distributed across different cloud provider consoles and management tools.
- **Limited visibility:** There is no centralized overview of projects, environments, servers, and hosted applications.
- **Resource monitoring difficulties:** CPU and RAM consumption are not always monitored consistently.
- **Incident management complexity:** Detecting resource overloads and identifying unavailable servers can require manual intervention.
- **Access management:** Different teams need different levels of access to infrastructure resources.

CloudOps Manager provides a centralized solution to these problems by combining resource management, monitoring, and incident handling in a single application.

---

##  Project Objectives

The main objectives of CloudOps Manager are:

| ID | Objective | Description |
|---|---|---|
| O1 | Centralized Management | Manage projects, teams, servers, environments, and applications. |
| O2 | Secure Authentication | Implement JWT authentication and role-based access control. |
| O3 | Infrastructure Monitoring | Monitor CPU, RAM, and server availability. |
| O4 | Incident Detection | Detect abnormal resource consumption using configurable thresholds. |
| O5 | Global Dashboard | Provide real-time-oriented visibility through indicators and charts. |
| O6 | Containerization | Package the application using Docker and Docker Compose. |
| O7 | Quality and Documentation | Provide API documentation, validation, testing, and technical documentation. |

---

## Key Features

### 1. Project and Team Management

- Create, update, view, and delete projects.
- Organize projects by development environments.
- Manage teams and assign users to projects.
- Track project status and ownership.
- Search, filter, and paginate project records.

### 2. Server Management

Centralize information about infrastructure resources:

- VPS and Virtual Machines.
- Cloud provider and geographical region.
- CPU cores, RAM, and storage capacity.
- Server IP addresses.
- Operational status and availability.
- Project and environment associations.

### 3. Application Management

- Register applications hosted on servers.
- Associate applications with projects and environments.
- Track application versions and deployment status.
- Maintain application-to-server relationships.

### 4. Infrastructure Monitoring

Monitor the operational health of registered servers through:

- CPU utilization (%).
- RAM utilization (%).
- Historical performance measurements.
- Server availability and uptime.
- Periodic metric updates.
- Performance visualization through charts.

Monitoring measurements can be generated by an internal simulator or collected from controlled test infrastructure.

### 5. Alerts and Incident Management

The platform provides a configurable mechanism for identifying infrastructure anomalies.

- Define thresholds for CPU, RAM, and availability.
- Assign severity levels: Info, Warning, and Critical.
- Automatically detect threshold violations.
- Create and maintain incident records.
- Acknowledge and resolve incidents.
- Maintain incident history and timestamps.
- Associate incidents with the corresponding server.

### 6. Global Dashboard

The dashboard provides a consolidated view of infrastructure health.

**Key indicators include:**

- Total number of projects.
- Total number of servers.
- Servers grouped by operational status.
- Number of registered applications.
- Open incidents grouped by severity.
- Average CPU and RAM utilization.
- Overall server availability.

**Visualization components include:**

- CPU and RAM performance trends.
- Incident evolution over time.
- Server distribution by cloud provider.
- Most heavily loaded servers.
- Latest infrastructure incidents.

### 7. Authentication and Authorization

CloudOps Manager uses secure authentication and role-based access control (RBAC).

- JWT-based authentication.
- Secure password hashing.
- Protected API endpoints.
- Role-based authorization.
- User and profile management.
- Restricted administrative operations.

---

##  System Architecture

CloudOps Manager follows a three-tier architecture that separates the presentation layer, business logic, and data persistence.

### High-Level Architecture

```mermaid
flowchart TB
    U["👤 Platform Users"]
    
    subgraph FRONT["Presentation Layer"]
        FE["Next.js + React Frontend"]
        UI["Dashboard / Projects / Servers / Alerts"]
    end

    subgraph BACK["Application Layer"]
        API["NestJS REST API"]
        AUTH["JWT Authentication & RBAC"]
        PM["Project & Server Management"]
        MON["Monitoring Engine"]
        ALERT["Alert & Incident Management"]
        SCHED["Internal Scheduler & Simulator"]
    end

    subgraph DATA["Data Layer"]
        DB[("PostgreSQL Database")]
    end

    U --> FE
    FE --> UI
    UI <-->|HTTP / JSON| API
    API --> AUTH
    API --> PM
    API --> MON
    API --> ALERT
    SCHED --> MON
    MON --> DB
    PM --> DB
    ALERT --> DB
    API --> DB
```

### Architecture Components

| Layer | Component | Responsibility |
|---|---|---|
| Presentation | Next.js / React | User interface and dashboard visualization. |
| Application | NestJS | Business logic and REST API. |
| Security | JWT / RBAC | Authentication and authorization. |
| Monitoring | Simulator / Collector | Production of CPU and RAM measurements. |
| Scheduling | Internal Scheduler | Periodic monitoring and threshold evaluation. |
| Persistence | PostgreSQL | Relational storage of application data. |
| Infrastructure | Docker Compose | Container orchestration for the application stack. |

### Communication Flow

1. Users interact with the platform through the Next.js interface.
2. The frontend sends HTTP requests to the NestJS REST API.
3. The backend authenticates requests and checks user permissions.
4. Business services process the requested operations.
5. PostgreSQL stores and retrieves application data.
6. Monitoring services generate or receive infrastructure measurements.
7. The monitoring engine evaluates thresholds and manages incidents.
8. The dashboard retrieves the information and displays infrastructure indicators.

---

## Infrastructure Simulation

CloudOps Manager is designed to manage a distributed infrastructure composed of multiple projects, servers, and applications.

The following illustration represents a conceptual infrastructure environment used to demonstrate the platform's monitoring and management capabilities.

### Simulated Cloud Infrastructure

```mermaid
flowchart TB
    CM[" CloudOps Manager"]

    CM --> P1
    CM --> P2
    CM --> P3

    subgraph P1["Project A - Production"]
        VPS1["VPS Server 01"]
        VPS2["VPS Server 02"]
        APP1["Application A"]
        APP2["Application B"]
        VPS1 --> APP1
        VPS2 --> APP2
    end

    subgraph P2["Project B - Staging"]
        VM1["Virtual Machine 01"]
        VM2["Virtual Machine 02"]
        APP3["Application C"]
        APP4["Application D"]
        VM1 --> APP3
        VM2 --> APP4
    end

    subgraph P3["Project C - Development"]
        VM3["Development Server"]
        APP5["Application E"]
        VM3 --> APP5
    end

    VPS1 --> METRICS["Monitoring Metrics"]
    VPS2 --> METRICS
    VM1 --> METRICS
    VM2 --> METRICS
    VM3 --> METRICS

    METRICS --> ENGINE["Monitoring Engine"]
    ENGINE --> DASH["Centralized Dashboard"]
    ENGINE --> ALERTS["Incident Detection"]
```

### Infrastructure Monitoring Concept

Each registered server is represented in CloudOps Manager with its technical specifications, operational status, hosted applications, and monitoring information.

Example of simulated infrastructure resources:

| Server | Environment | CPU | RAM | Status |
|---|---|---:|---:|---|
| VPS-PROD-01 | Production | 4 cores | 8 GB | Online |
| VPS-PROD-02 | Production | 8 cores | 16 GB | Online |
| VM-STAGING-01 | Staging | 2 cores | 4 GB | Online |
| VM-DEV-01 | Development | 2 cores | 4 GB | Offline |

*The values above are illustrative examples, not live infrastructure measurements.*

---

##  Monitoring and Alerting Workflow

Monitoring is one of the central components of CloudOps Manager.

The system uses periodic measurements to evaluate server health and identify abnormal resource consumption.

### Monitoring Process

```mermaid
flowchart TD
    A["Registered Servers"]
    B["Monitoring Simulator / Collector"]
    C["Generate or Receive CPU & RAM Metrics"]
    D["Store Measurements in PostgreSQL"]
    E["Evaluate Configured Thresholds"]
    F{"Threshold Exceeded?"}
    G["Create Alert"]
    H["Update Incident History"]
    I["Update Dashboard"]
    J["Continue Monitoring"]
    K["Server Availability Check"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F -->|Yes| G
    G --> H
    F -->|No| I
    H --> I
    I --> J
    J --> B
    B --> K
```

### Example of Threshold Evaluation

| Metric | Example Threshold | Severity |
|---|---:|---|
| CPU Usage | Above 80% | Warning |
| CPU Usage | Above 95% | Critical |
| RAM Usage | Above 85% | Warning |
| RAM Usage | Above 95% | Critical |
| Availability | Server unavailable | Critical |

*These values illustrate possible monitoring rules. Thresholds are configurable.*

### Incident Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Open: Threshold exceeded
    Open --> Acknowledged: Operator acknowledges
    Acknowledged --> Resolved: Incident resolved
    Open --> Resolved: Metric returns to normal
    Resolved --> [*]
```

The incident lifecycle allows operational teams to identify, acknowledge, investigate, and resolve infrastructure problems while maintaining an incident history.

---

##  User Roles and Permissions

CloudOps Manager defines three human user roles with different authorization levels.

| Functionality | Admin | DevOps | Viewer |
|---|:---:|:---:|:---:|
| Access Dashboard | ✓ | ✓ | ✓ |
| View Projects | ✓ | ✓ | ✓ |
| Manage Projects | ✓ | ✓ | ✗ |
| Manage Servers | ✓ | ✓ | ✗ |
| Manage Applications | ✓ | ✓ | ✗ |
| View Monitoring Metrics | ✓ | ✓ | ✓ |
| Manage Alert Rules | ✓ | ✓ | ✗ |
| Acknowledge Incidents | ✓ | ✓ | ✗ |
| Resolve Incidents | ✓ | ✓ | ✗ |
| Manage Users and Roles | ✓ | ✗ | ✗ |
| View Incident History | ✓ | ✓ | ✓ |

### Admin
Responsible for the overall administration of the platform.

- Manage user accounts and roles.
- Manage all projects, servers, and applications.
- Configure alert thresholds.
- Access administrative operations and audit information.

### DevOps
Responsible for infrastructure operations.

- Manage projects and environments.
- Register and maintain servers.
- Manage hosted applications.
- Configure monitoring rules.
- Handle and resolve incidents.

### Viewer
Responsible for consulting infrastructure information.

- View projects, servers, and applications.
- Consult monitoring charts and indicators.
- Access the global dashboard.
- View alert and incident history.

---

## Technology Stack

The platform is based on modern web development and containerization technologies.

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| React | User interface development |
| TypeScript | Type-safe development |
| NestJS | Backend framework |
| Node.js | Backend runtime |
| PostgreSQL | Relational database |
| REST API | Frontend/backend communication |
| JWT | Authentication |
| Docker | Application containerization |
| Docker Compose | Multi-container application management |
| Swagger / OpenAPI | API documentation |

### Frontend

**Next.js + React + TypeScript**

Responsible for:
- Responsive user interface.
- Dashboard and data visualization.
- Project and infrastructure management screens.
- Authentication and protected navigation.
- API integration and form validation.

### Backend

**NestJS + TypeScript**

Responsible for:
- REST API endpoints.
- Business logic and data processing.
- Authentication and authorization.
- Project, server, and application management.
- Monitoring and incident management.
- Input validation and error handling.

### Database

**PostgreSQL**

Responsible for persistent storage of:
- Users and roles.
- Projects and teams.
- Environments and servers.
- Applications.
- Monitoring measurements.
- Alert rules and incidents.
- Audit information.

### Containerization

**Docker + Docker Compose**

Used to package and orchestrate the main application services:

- Frontend container.
- Backend container.
- PostgreSQL container.
- Persistent database storage.

---

##  Database Overview

CloudOps Manager uses a relational database model to maintain relationships between infrastructure resources.

### Main Data Entities

| Entity | Description |
|---|---|
| User | Platform accounts and authentication information. |
| Role | User authorization levels. |
| Project | Managed IT projects. |
| Team | Teams assigned to projects. |
| Environment | Development, staging, and production environments. |
| Server | VPS and virtual machine records. |
| Application | Applications deployed on servers. |
| Metric | Historical CPU and RAM measurements. |
| AlertRule | Configurable monitoring thresholds. |
| Incident | Detected infrastructure problems. |
| AuditLog | Records of important user operations. |

### Conceptual Entity Relationships

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    USER }o--o{ TEAM : belongs_to
    PROJECT ||--o{ ENVIRONMENT : contains
    PROJECT }o--o{ TEAM : assigned_to
    PROJECT ||--o{ SERVER : manages
    ENVIRONMENT ||--o{ SERVER : groups
    SERVER ||--o{ APPLICATION : hosts
    SERVER ||--o{ METRIC : generates
    SERVER ||--o{ INCIDENT : experiences
    ALERT_RULE ||--o{ INCIDENT : triggers
    USER ||--o{ INCIDENT : handles
    USER ||--o{ AUDIT_LOG : generates
```

*This diagram represents the conceptual relationships of the platform. The final physical database model defines the exact foreign keys, constraints, and cardinalities.*

---

## Project Structure

The repository follows a frontend/backend separation to maintain modularity and simplify development and maintenance.

```text
CloudOps-Manager/
│
├── cloudops-frontend/
│   ├── app/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── cloudops-backend/
│   ├── src/
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   ├── test/
│   └── package.json
│
├── docs/
│   ├── architecture/
│   └── diagrams/
│
├── docker-compose.yml
│
└── README.md
```

### Main Directories

- `cloudops-frontend/`: Next.js application and user interface.
- `cloudops-backend/`: NestJS REST API and business services.
- `docs/`: Technical documentation, architecture, and UML diagrams.
- `docker-compose.yml`: Multi-container application configuration.
- `README.md`: Project introduction and documentation.

---

## Security and Quality

Security and reliability are fundamental aspects of CloudOps Manager.

### Security

- JWT-based authentication.
- Password hashing using bcrypt or Argon2.
- Role-based access control.
- Backend authorization guards.
- DTO validation and controlled API inputs.
- Environment-based configuration of sensitive variables.
- Restricted CORS configuration.
- Protection against unauthorized operations.

### API Quality

- RESTful API conventions.
- Swagger/OpenAPI documentation.
- Standardized error responses.
- Pagination, filtering, searching, and sorting.
- Input validation and exception handling.
- Unit and integration testing.

### Reliability and Performance

- Persistent PostgreSQL storage.
- Database relationships and integrity constraints.
- Indexed monitoring history queries.
- Stateless backend architecture.
- Container restart policies.
- Controlled periodic monitoring operations.

---

## Deployment Architecture

CloudOps Manager is designed as a containerized application that can run on a virtual machine, VPS, or cloud infrastructure.

Docker Compose provides a reproducible deployment environment.

### Container Architecture

```mermaid
flowchart TB
    CLIENT[" Web Browser"]

    subgraph HOST["Docker Host / VM / VPS"]
        subgraph COMPOSE["Docker Compose"]
            FRONT["Frontend Container<br/>Next.js"]
            BACK["Backend Container<br/>NestJS REST API"]
            DB["PostgreSQL Container"]
        end
        VOL[("Persistent Database Volume")]
        
        DB --> VOL
    end

    CLIENT -->|HTTP| FRONT
    FRONT -->|REST API| BACK
    BACK -->|SQL| DB
```

### Deployment Targets

The application architecture is designed to support deployment on:

- Virtual Machines.
- Virtual Private Servers.
- Cloud infrastructure.
- AWS or Microsoft Azure environments.

Cloud deployment is considered a future deployment target, separate from the core application architecture.

---

## UML Diagrams

This section is reserved for the formal UML documentation of CloudOps Manager.

The diagrams will describe the system's functional behavior, structural organization, and interactions between components.

### 1. Use Case Diagram

**Purpose:** Represent the interactions between the system actors (Admin, DevOps, Viewer, Monitoring Simulator, and Scheduler) and the platform's functionalities.

**Diagram:**

<!-- INSERT USE CASE DIAGRAM HERE -->

![CloudOps Manager - Use Case Diagram](docs/diagrams/use-case-diagram.png)

### 2. Class Diagram

**Purpose:** Represent the main classes, attributes, methods, relationships, and dependencies within the CloudOps Manager application.

**Diagram:**

<!-- INSERT CLASS DIAGRAM HERE -->

![CloudOps Manager - Class Diagram](docs/diagrams/class-diagram.png)

### 3. Sequence Diagrams

**Purpose:** Describe the chronological interactions between users, frontend components, backend services, and the database during important operations.

**Sequence Diagram 1 – User Authentication**

<!-- INSERT AUTHENTICATION SEQUENCE DIAGRAM HERE -->

![Authentication Sequence Diagram](docs/diagrams/sequence-authentication.png)

**Sequence Diagram 2 – Infrastructure Monitoring and Alert Detection**

<!-- INSERT MONITORING SEQUENCE DIAGRAM HERE -->

![Monitoring Sequence Diagram](docs/diagrams/sequence-monitoring.png)

**Sequence Diagram 3 – Server Management**

<!-- INSERT SERVER MANAGEMENT SEQUENCE DIAGRAM HERE -->

![Server Management Sequence Diagram](docs/diagrams/sequence-server-management.png)

---

## Installation and Usage

### Prerequisites

- Node.js
- npm
- Docker
- Docker Compose
- Git

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/CloudOps-Manager.git

cd CloudOps-Manager
```

### Start the Application with Docker Compose

```bash
docker compose up --build
```

The expected application services are:

| Service | Description |
|---|---|
| Frontend | Next.js web interface |
| Backend | NestJS REST API |
| Database | PostgreSQL |

The application configuration is managed through environment variables.

Refer to the environment configuration documentation before starting the services.


---


---

<p align="center">
  <strong>CloudOps Manager</strong>
  <br/>
  Centralize. Monitor. Manage. Secure.
  <br/><br/>
  <em>Bringing cloud infrastructure operations into one unified platform.</em>
</p>