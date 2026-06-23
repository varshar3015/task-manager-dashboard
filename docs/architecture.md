# System Architecture Documentation

## Overview

The Windows Task Manager Dashboard follows a modern client-server architecture with real-time communication capabilities. The system is designed for scalability, maintainability, and optimal performance.

## System Architecture Diagram

```mermaid
graph TB
    subgraph "Windows System"
        WS[Windows System APIs]
        SI[systeminformation Library]
        OS[OS Module]
    end
    
    subgraph "Backend Server (Node.js)"
        API[Express REST API]
        WS_SERVER[WebSocket Server]
        CRON[Cron Scheduler]
        DATA[System Data Collector]
    end
    
    subgraph "Frontend Application (React)"
        UI[User Interface]
        CHARTS[Chart Components]
        SIDEBAR[Navigation Sidebar]
        WS_CLIENT[WebSocket Client]
    end
    
    subgraph "Real-time Communication"
        SOCKET[Socket.IO Connection]
    end
    
    WS --> SI
    WS --> OS
    SI --> DATA
    OS --> DATA
    DATA --> API
    DATA --> WS_SERVER
    CRON --> DATA
    
    API --> UI
    WS_SERVER --> SOCKET
    SOCKET --> WS_CLIENT
    WS_CLIENT --> UI
    
    UI --> CHARTS
    UI --> SIDEBAR
    
    style WS fill:#e1f5fe
    style API fill:#fff3e0
    style UI fill:#f3e5f5
    style SOCKET fill:#e8f5e8
```

## API Flow Diagram

```mermaid
sequenceDiagram
    participant C as Client (React)
    participant WS as WebSocket Server
    participant API as REST API
    participant SYS as System Info Collector
    participant OS as Operating System
    
    Note over C,OS: Initial Connection & Setup
    C->>WS: Connect via Socket.IO
    WS-->>C: Connection Acknowledged
    
    Note over C,OS: REST API Data Fetching
    C->>API: GET /api/all
    API->>SYS: Collect System Data
    SYS->>OS: Query CPU, Memory, Disk, etc.
    OS-->>SYS: Return System Metrics
    SYS-->>API: Formatted Data
    API-->>C: JSON Response
    
    Note over C,OS: Real-time Updates (Every 3 seconds)
    loop Every 3 seconds
        Note over WS,OS: Cron Job Triggered
        WS->>SYS: Collect Latest Data
        SYS->>OS: Query Current Metrics
        OS-->>SYS: Current System State
        SYS-->>WS: Updated Data
        WS->>C: Emit 'systemData' event
        C->>C: Update UI Components
    end
    
    Note over C,OS: Component-Specific Requests
    C->>API: GET /api/cpu
    API->>SYS: Get CPU Info
    SYS->>OS: CPU Queries
    OS-->>SYS: CPU Metrics
    SYS-->>API: CPU Data
    API-->>C: CPU JSON
    
    Note over C,OS: Error Handling
    API->>SYS: Request Data
    SYS->>OS: System Query
    OS-->>SYS: Error/No Data
    SYS-->>API: Error Response
    API-->>C: 500 Error with Message
```

## Component Architecture

### Backend Components

```mermaid
graph TB
    subgraph "Express Server"
        MAIN[server.js]
        ROUTES[API Routes]
        MW[Middleware]
    end
    
    subgraph "Data Layer"
        CPU[CPU Info Collector]
        MEM[Memory Info Collector]
        DISK[Disk Info Collector]
        PROC[Process Info Collector]
        NET[Network Info Collector]
        SYS[System Info Collector]
    end
    
    subgraph "Real-time Layer"
        SOCKETIO[Socket.IO Server]
        CRON_JOB[Cron Scheduler]
        CACHE[Data Cache]
    end
    
    MAIN --> ROUTES
    MAIN --> MW
    MAIN --> SOCKETIO
    
    ROUTES --> CPU
    ROUTES --> MEM
    ROUTES --> DISK
    ROUTES --> PROC
    ROUTES --> NET
    ROUTES --> SYS
    
    CRON_JOB --> CACHE
    CACHE --> SOCKETIO
    
    style MAIN fill:#ffeb3b
    style SOCKETIO fill:#4caf50
    style CACHE fill:#2196f3
```

### Frontend Components

```mermaid
graph TB
    subgraph "React Application"
        APP[App.js - Main Container]
        HEADER[Header Component]
        SIDEBAR[Sidebar Navigation]
    end
    
    subgraph "Page Components"
        DASHBOARD[Dashboard Overview]
        CPU_PAGE[CPU Section]
        MEM_PAGE[Memory Section]
        DISK_PAGE[Disk Section]
        PROC_PAGE[Process Section]
        NET_PAGE[Network Section]
        SYS_PAGE[System Section]
    end
    
    subgraph "Shared Components"
        CHARTS[Chart Components]
        CARDS[Info Cards]
        TABLES[Data Tables]
        PROGRESS[Progress Bars]
    end
    
    subgraph "Services"
        SOCKET_CLIENT[Socket.IO Client]
        API_CLIENT[API Client]
    end
    
    APP --> HEADER
    APP --> SIDEBAR
    APP --> DASHBOARD
    APP --> CPU_PAGE
    APP --> MEM_PAGE
    APP --> DISK_PAGE
    APP --> PROC_PAGE
    APP --> NET_PAGE
    APP --> SYS_PAGE
    
    DASHBOARD --> CHARTS
    CPU_PAGE --> CHARTS
    MEM_PAGE --> CHARTS
    
    DASHBOARD --> CARDS
    CPU_PAGE --> CARDS
    
    PROC_PAGE --> TABLES
    
    SOCKET_CLIENT --> APP
    API_CLIENT --> APP
    
    style APP fill:#e91e63
    style CHARTS fill:#9c27b0
    style SOCKET_CLIENT fill:#4caf50
```

## Data Flow Architecture

### System Information Collection Flow

```mermaid
flowchart TD
    START([Application Start]) --> INIT[Initialize Express Server]
    INIT --> SETUP_SOCKET[Setup Socket.IO Server]
    SETUP_SOCKET --> SETUP_CRON[Setup Cron Job]
    SETUP_CRON --> COLLECT[Collect Initial System Data]
    
    COLLECT --> CPU_INFO[Get CPU Information]
    COLLECT --> MEM_INFO[Get Memory Information]
    COLLECT --> DISK_INFO[Get Disk Information]
    COLLECT --> PROC_INFO[Get Process Information]
    COLLECT --> NET_INFO[Get Network Information]
    COLLECT --> SYS_INFO[Get System Information]
    
    CPU_INFO --> AGGREGATE[Aggregate All Data]
    MEM_INFO --> AGGREGATE
    DISK_INFO --> AGGREGATE
    PROC_INFO --> AGGREGATE
    NET_INFO --> AGGREGATE
    SYS_INFO --> AGGREGATE
    
    AGGREGATE --> CACHE_DATA[Cache System Data]
    CACHE_DATA --> EMIT_SOCKET[Emit via WebSocket]
    EMIT_SOCKET --> WAIT[Wait 3 Seconds]
    WAIT --> COLLECT
    
    CACHE_DATA --> SERVE_API[Serve via REST API]
    
    style START fill:#4caf50
    style AGGREGATE fill:#ff9800
    style EMIT_SOCKET fill:#2196f3
```

### Frontend Data Processing Flow

```mermaid
flowchart TD
    CLIENT_START([Client Application Start]) --> CONNECT_WS[Connect to WebSocket]
    CONNECT_WS --> INITIAL_FETCH[Fetch Initial Data via API]
    
    INITIAL_FETCH --> RENDER_UI[Render Initial UI]
    RENDER_UI --> LISTEN_WS[Listen for WebSocket Events]
    
    LISTEN_WS --> RECEIVE_DATA{Receive Real-time Data?}
    RECEIVE_DATA -->|Yes| UPDATE_STATE[Update Component State]
    RECEIVE_DATA -->|No| LISTEN_WS
    
    UPDATE_STATE --> PROCESS_CPU[Process CPU Data]
    UPDATE_STATE --> PROCESS_MEM[Process Memory Data]
    UPDATE_STATE --> PROCESS_DISK[Process Disk Data]
    UPDATE_STATE --> PROCESS_PROC[Process Process Data]
    UPDATE_STATE --> PROCESS_NET[Process Network Data]
    UPDATE_STATE --> PROCESS_SYS[Process System Data]
    
    PROCESS_CPU --> UPDATE_CHARTS[Update Charts & Visualizations]
    PROCESS_MEM --> UPDATE_CHARTS
    PROCESS_DISK --> UPDATE_CHARTS
    
    PROCESS_PROC --> UPDATE_TABLES[Update Process Tables]
    PROCESS_NET --> UPDATE_CARDS[Update Info Cards]
    PROCESS_SYS --> UPDATE_CARDS
    
    UPDATE_CHARTS --> RE_RENDER[Re-render Components]
    UPDATE_TABLES --> RE_RENDER
    UPDATE_CARDS --> RE_RENDER
    
    RE_RENDER --> LISTEN_WS
    
    style CLIENT_START fill:#4caf50
    style UPDATE_CHARTS fill:#9c27b0
    style RE_RENDER fill:#e91e63
```

## Technology Stack Detail

### Backend Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Runtime | Node.js v14+ | JavaScript runtime environment |
| Framework | Express.js | Web application framework |
| Real-time | Socket.IO | Bidirectional event-based communication |
| System Info | systeminformation | Hardware/software information library |
| Scheduling | node-cron | Task scheduling for periodic updates |
| CORS | cors | Cross-Origin Resource Sharing middleware |

### Frontend Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Framework | React.js | User interface library |
| Styling | Tailwind CSS | Utility-first CSS framework |
| Charts | Recharts | Chart library for data visualization |
| Icons | Lucide React | Icon library |
| HTTP Client | Axios | Promise-based HTTP client |
| Real-time | Socket.IO Client | WebSocket client for real-time updates |

## Deployment Architecture

### Development Environment

```mermaid
graph TB
    subgraph "Developer Machine"
        DEV_BACKEND[Backend Server :5000]
        DEV_FRONTEND[React Dev Server :3000]
        DEV_BROWSER[Browser]
    end
    
    DEV_FRONTEND --> DEV_BROWSER
    DEV_BROWSER --> DEV_BACKEND
    DEV_BACKEND -.->|WebSocket| DEV_BROWSER
    
    style DEV_BACKEND fill:#ff9800
    style DEV_FRONTEND fill:#2196f3
    style DEV_BROWSER fill:#4caf50
```

### Production Environment

```mermaid
graph TB
    subgraph "Production Server"
        NGINX[Nginx Reverse Proxy]
        NODE_SERVER[Node.js Production Server]
        STATIC_FILES[Built React App]
    end
    
    subgraph "Client"
        BROWSER[User Browser]
    end
    
    BROWSER --> NGINX
    NGINX --> NODE_SERVER
    NGINX --> STATIC_FILES
    NODE_SERVER -.->|WebSocket| BROWSER
    
    style NGINX fill:#4caf50
    style NODE_SERVER fill:#ff9800
    style STATIC_FILES fill:#2196f3
```

## Security Considerations

### Backend Security
- CORS configuration for allowed origins
- Input validation for API endpoints
- Rate limiting for API requests
- Error handling to prevent information leakage
- Secure WebSocket connections

### Frontend Security
- Environment-specific API endpoints
- Secure WebSocket connections (WSS in production)
- Input sanitization for user interactions
- CSP (Content Security Policy) headers
- XSS protection through React's built-in escaping

## Performance Optimizations

### Backend Optimizations
- Efficient data collection with caching
- Batch system information queries
- Optimized cron scheduling
- Memory-efficient process handling
- Connection pooling for WebSocket

### Frontend Optimizations
- Component memoization with React.memo
- Efficient re-rendering with proper dependency arrays
- Chart optimization with data sampling
- Virtual scrolling for large process lists
- Debounced search inputs

## Scalability Considerations

### Horizontal Scaling
- Stateless API design for load balancing
- WebSocket clustering with Redis adapter
- Microservices architecture for large deployments
- Database integration for historical data

### Vertical Scaling
- Optimized memory usage
- Efficient CPU utilization
- Minimal system resource overhead
- Graceful degradation under high load

---

This architecture provides a solid foundation for real-time system monitoring with room for future enhancements and scaling requirements.