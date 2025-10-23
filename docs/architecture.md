# Architecture diagram

This brief diagram shows how the Health Goal microservice fits into a MACH ecosystem. It highlights interactions between the Frontend (Consumer UI), the Health Goal microservice (API), and typical supporting services like Identity (Auth), an Event router, and a Data store (not implemented in this exercise).

```mermaid
flowchart LR
  subgraph Browser
    UI["Consumer UI (React)"]
  end

  subgraph CDN
    Static["Static Assets / CDN"]
  end

  subgraph MACH["MACH Ecosystem"]
    Auth["Identity Service / OAuth2"]
    API["Health Goal Microservice\nNode/Express\nREST API: /api/health-goals"]
    Data["Persistent Data store\nPostgres / MongoDB"]
    Events["Event Router / Message Bus"]
  end

  UI -->|API calls (REST JSON)| API
  UI -->|Static files served| Static
  UI -->|Auth flow| Auth
  API -->|reads/writes| Data
  API -->|publishes events| Events

  classDef service fill:#f8f9fa,stroke:#333,stroke-width:1;
  class API,Auth,Data,Events service;
```

Notes:
- In this exercise the backend uses an in-memory store (no `Data` service). In a production MACH architecture the microservice would persist data to a managed database and publish events to an event router for eventual consistency and integrations.
- The microservice is API-first and headless — the React frontend consumes the API but any other client (mobile, other services) could as well.
