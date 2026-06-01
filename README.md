# 🍽️ Food Management System (Full-Stack CRUD)

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React Query](https://img.shields.io/badge/React_Query-v5.0-FF4154?style=for-the-badge&logo=react-query&logoColor=white)](https://tanstack.com/query/latest)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5.5-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Render](https://img.shields.io/badge/Render-Deployed-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://render.com/)

A modern, highly responsive, and robust **Full-Stack CRUD Application** designed for managing food inventory. The application bridges a **Spring Boot 3 REST API** backend deployed on Render with a high-performance **React 19 SPA** frontend built using Vite, TypeScript, and Tailwind CSS v4.

---

## 🏗️ System Architecture

The following diagram illustrates the client-server architecture, database communication, and hosting layout:

```mermaid
graph TD
    subgraph Client [Client-Side: React SPA]
        Vite[Vite Dev Server / Static Files]
        RQ[React Query State Manager]
        RC[React 19 UI Components]
        TW[Tailwind CSS v4 Engine]
        
        RC -->|Invokes Hooks| RQ
        RQ -->|Fetch Requests| API_URL[API Client: Fetch]
    end

    subgraph Hosting [Deployment Environment]
        API_URL -->|HTTPS REST Request| Render[Render Web Service]
        
        subgraph Backend [Backend-Side: Spring Boot API]
            Render --> SB[Spring Boot 3 Application]
            SB --> SpringData[Spring Data JPA / Hibernate]
        end
        
        subgraph Database [Persistence Layer]
            SpringData --> MySQL[(MySQL Database)]
        end
    end

    style Vite fill:#646CFF,stroke:#fff,stroke-width:2px,color:#fff
    style RC fill:#61DAFB,stroke:#fff,stroke-width:2px,color:#000
    style SB fill:#6DB33F,stroke:#fff,stroke-width:2px,color:#fff
    style MySQL fill:#4479A1,stroke:#fff,stroke-width:2px,color:#fff
    style Render fill:#46E3B7,stroke:#fff,stroke-width:2px,color:#000
```

---

## 🌟 Key Features

*   **📊 Live Dashboard**: Interactive Home screen showing the inventory status (total items count) and quick actions.
*   **🔍 Searchable Inventory Table**: Client-side filtering allowing instant food item search by name.
*   **➕ Full CRUD Operations**: User-friendly form interfaces to view, create, edit, and delete food items with clean status workflows.
*   **⚡ Optimized API State & Caching**: Powered by **TanStack React Query**, featuring automated cache invalidation, background updates, loading state skeleton screens, and retry logic.
*   **🔔 Global Toast Notifications**: Custom context-based success and error popup alert system.
*   **🐳 Multi-Stage Docker Containerization**: Optimized backend Docker build ready for enterprise scale.
*   **🌐 Production Hosting**: Backend API fully deployed on Render (`springboot-crud-api-kh7i.onrender.com`).

---

## 📸 Visual Tour & User Interface

> [!NOTE]
> Save your attached screenshots in the `/screenshots` directory as labeled below to render them on GitHub.

| **Dashboard Page** | **Food Inventory List** |
|:---:|:---:|
| ![Dashboard](./screenshots/dashboard.png) | ![Food List](./screenshots/food-list.png) |
| *Overview of total items & quick navigation* | *Inventory table with live search and actions* |
| **Add Food Item Form** | **REST API Output (JSON)** |
| ![Add Food](./screenshots/add-food.png) | ![API Response](./screenshots/api-response.png) |
| *Form inputs with Validation for item name & price* | *Render-deployed Spring Boot REST API Endpoint* |

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 (Functional Components & Hooks)
- **Language**: TypeScript (Type-safe component properties and API payloads)
- **Build Tool**: Vite (Ultra-fast build and HMR)
- **Styling**: Tailwind CSS v4 (Modern CSS framework with native cascade integration)
- **Client State & Cache**: React Query v5 (Declarative data synchronization)
- **Routing**: React Router v7 (Client-side nested routing and layout control)

### Backend
- **Framework**: Spring Boot 3.5.5
- **ORM**: Spring Data JPA & Hibernate
- **Database**: MySQL (Production-ready relational database)
- **Build Engine**: Maven
- **Containerization**: Docker (Multi-stage build)
- **Deployment**: Render Web Services

---

## 📁 Repository Structure

### Frontend (`/AdvancedReactSpringBootCrud`)
```
src/
├── components/          # Reusable UI widgets (Toast, ErrorDisplay, Skeletons)
├── hooks/               # Custom hooks wrapper (useFoodItems query/mutations)
├── pages/               # Routed pages (Home, FoodList, FoodForm)
├── services/            # API integration layer using Fetch client
├── types/               # TypeScript interfaces
├── App.tsx              # React router route definitions
├── main.tsx             # Application entry point & QueryClientProvider setup
└── index.css            # Tailwind directives and utility configurations
```

### Backend (`/SpringBoot-CRUD-API`)
```
src/main/java/com/codewith/firstApp/
├── FirstAppApplication.java     # Main application bootstrapper
├── controllers/                 # REST Controller endpoints (FoodItemController, OrderController)
├── entity/                      # JPA Database Entities (FoodItems)
└── repository/                  # Spring Data JPA Repository interface
```

---

## 🚀 Getting Started

### 1. Prerequisite Environments
Ensure you have the following installed on your machine:
- **Java 17+**
- **Node.js 18+** & **npm**
- **MySQL Database Server**
- **Maven** (or use the included wrapper `./mvnw`)

---

### 2. Backend Setup (`SpringBoot-CRUD-API`)

1. Navigate to the backend directory:
   ```bash
   cd SpringBoot-CRUD-API
   ```
2. Configure your database settings. Create a MySQL database named `springboot_crud`, then set your credentials in `src/main/resources/application.properties` or define them as environment variables:
   ```bash
   export DB_HOST=localhost
   export DB_PORT=3306
   export DB_NAME=springboot_crud
   export DB_USERNAME=your_username
   export DB_PASSWORD=your_password
   ```
3. Build and package the Spring Boot jar:
   ```bash
   ./mvnw clean install
   ```
4. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
   The backend API will start on **`http://localhost:8080`**.

---

### 3. Frontend Setup (`AdvancedReactSpringBootCrud`)

1. Navigate to the frontend directory:
   ```bash
   cd AdvancedReactSpringBootCrud
   ```
2. Install the node packages:
   ```bash
   npm install
   ```
3. Set the environment variable for your API location by creating a `.env` file in the root:
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```
4. Spin up the Vite development server:
   ```bash
   npm run dev
   ```
   Open **`http://localhost:5173`** in your browser to view the application.

---

## 🎓 Recruiter & Architect Highlights

### ⚡ Declarative Data Fetching & Cache Synchronization
Instead of relying on standard `useEffect` hooks for API fetches, this application utilizes **React Query**. Invalidation of queries (`queryClient.invalidateQueries`) is automatically triggered upon any successful POST, PUT, or DELETE mutation, maintaining clean UI state synchronization with zero lag:
```typescript
export function useCreateFoodItem() {
  const queryClient = useQueryClient()
  return useMutation<FoodItem, Error, FoodItemFormData>({
    mutationFn: createFoodItem,
    onSuccess: () => {
      // Instantly forces refetching and updates all dashboard components
      queryClient.invalidateQueries({ queryKey: ['foodItems'] })
    },
  })
}
```

### 🛡️ Type Safety Across the Network Boundary
The app defines clean TypeScript interfaces matching the Spring Boot JPA models. This ensures autocomplete and lint-time error verification during layout assembly:
```typescript
export interface FoodItem {
  id: number
  name: string
  price: string
}

export type FoodItemFormData = Omit<FoodItem, 'id'>
```

### 📬 Custom Component Feedback Architecture
Rather than adding bloated third-party notification packages, we implemented a custom context-based Toast system (`src/components/Toast.tsx`) triggered via standard hook patterns:
```typescript
const { showToast } = useToast()
// usage: showToast(`"${name}" has been deleted`, 'success')
```

### 🐳 Containerized Production Deployments
The Spring Boot backend is containerized using a multi-stage Docker build, separating compile-time dependencies from the slim run-time JRE container, optimizing cold start times on cloud hosts like Render.
