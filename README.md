# Alpha Marketplace 

A complete, enterprise-grade e-commerce monorepo application built from scratch.

##  Project Architecture & Tech Stack
- **Backend:** Java 21 (LTS), Spring Boot 3.x, Maven
- **Database:** PostgreSQL (Relational Database)
- **Frontend:** React (Vite) + Tailwind CSS (Planned next)
- **Security:** Managed via Environment Variables (`${DB_PASSWORD}`)

##  Completed Milestones & System Decisions
1. **Monorepo Structure Setup:** Root folder created with isolated `/backend` subdirectory.
2. **Git Version Control Gitignore Rules:** Configured global tracking and security boundaries (`.gitignore`) to hide compiled folders and sensitive configurations.
3. **Database Handshake:** Established stable connection between Spring Data JPA and local `alpha_marketplace_db`.
4. **Health Check API:** Created `HealthCheckController` exposing `GET /api/health` returning confirmation strings.
5. **Database Model Design:** Developed professional `Product` Entity using `BigDecimal` for currency calculation safety.
6. **Data Access Bridge (Repository Layer):** Implemented `ProductRepository` extending `JpaRepository` for codeless CRUD operations.
7. **Automated Database Seeding:** Created `DataInitializer` component to automatically populate mock catalog items on startup.
8. **Product Catalog API Endpoint:** Created `ProductController` exposing `GET /api/products` returning the full database product list as a structured JSON array.
9. **React Workspace Initialization:** Scaffolding complete for modern frontend via Vite engine.
10. **Tailwind v4 Integration:** Engineered bleeding-edge UI configuration using modern PostCSS compilation layers (`@tailwindcss/postcss`).
11. **Full-Stack Integration (CORS Bypass):** Implemented `@CrossOrigin` security handshake rules on the backend and mapped runtime `useState`/`useEffect` consumption hooks on React to draw database information into UI layout matrix panels.
12. **Service Layer & Exception Framework:** Abstracted business operations into `ProductService` and engineered a web-annotated `ResourceNotFoundException` module to handle missing records with native HTTP 404 status codes.
13. **Dynamic Memory Filtering:** Built an interactive frontend dashboard search bar and an e-commerce stock availability filtering panel executing instant array scans across browser state layers.
14. **Inventory Creation Subsystem (POST API):** Engineered a secure `@PostMapping` route parsing raw `@RequestBody` JSON network payloads into verified persistent database product records.
15. **Interactive Creation Form:** Developed a sliding modal configuration form inside React to capture user specifications and dispatch non-blocking asynchronous `POST` requests to update persistent cloud layers on the fly.
16. **Inventory Deletion Subsystem (Full CRUD Complete):** Engineered an asynchronous `@DeleteMapping` API endpoint pipeline synced with interactive client-side dashboard warning triggers to drop target inventory blocks completely from PostgreSQL.
17. **Transactional Shopping Cart Engine:** Programmed a high-performance shopping cart system using reactive array states managing row composition additions, volume modulations, inventory boundary constraints, and exact financial currency precision logic.
18. **Order Processing Subsystem:** Designed a separate `Order` entity model, database repository schema bridge, business validation tier, and a secure cross-origin checkout controller pathway to permanently capture customer transactions inside PostgreSQL.

##  Current Session Progress (Save State)
- **Last Action:** Successfully seeded three enterprise-grade product rows into the PostgreSQL database.
- **Next Task:** Create a Product API Controller to fetch these seeded products and serve them over the web via JSON.

##  Current Session Progress (Save State)
- **Last Action:** Verified product JSON payload outputs correctly at `http://localhost:8080/api/products`.
- **Next Task:** Initialize the frontend workspace directory using React, Vite, and Tailwind CSS.

## Current Session Progress (Save State)
- **Last Action:** Successfully rendered a fully styled dark-theme placeholder card dashboard on `http://localhost:5173/`.
- **Next Task:** Connect the two worlds. Implement a fetch utility in React to bring database information out of Java and onto the visual screen cards.

##  Current Session Progress (Save State)
- **Last Action:** Successfully synchronized full database product data stream mapping across ports `8080` and `5173`.
- **Next Task:** Build the structural Service Layer in Java to house clean business validation logic rules.

##  Current Session Progress (Save State)
- **Last Action:** Verified single-item filtering (`/api/products/1`) and exception routing handles safely on port `8080`.
- **Next Task:** Expand backend functionality to support adding new items or build interactive interface features on the frontend.

## Current Session Progress (Save State)
- **Last Action:** Resolved a backend `@GetMapping` controller routing conflict, achieving a flawless dynamic data connection across systems.
- **Next Task:** Establish advanced operational capabilities by expanding our inventory tracking features.

## Current Session Progress (Save State)
- **Last Action:** Executed successful curl test validations, inserting a fourth inventory item (`"id": 4`) into the PostgreSQL table schema.
- **Next Task:** Expand our operational boundaries by designing either a frontend form to utilize this creation endpoint or building out a shopping cart utility.

##  Current Session Progress (Save State)
- **Last Action:** Cleaned up compilation syntax errors related to strict JSX character interpretation rules and achieved a flawless, clean Git working tree state.
- **Next Task:** Build out the interactive user shopping cart storage engine or look into deleting inventory records.

## Current Session Progress (Save State)
- **Last Action:** Resolved a backend library import mismatch, enabling smooth execution of the dynamic multi-layered item deletion engine.
- **Next Task:** Construct the complex frontend Shopping Cart State memory matrix framework.

## Current Session Progress (Save State)
- **Last Action:** Verified the transactional cart interface side-drawer calculations and business rules function perfectly on port `5173`.
- **Next Task:** Establish the global user experience improvements or dive into order processing data mapping.

## Current Session Progress (Save State)
- **Last Action:** Cleared backend package dependency mismatches inside Eclipse, successfully booting up the `orders` database relational table schema.
- **Next Task:** Connect the frontend React application's shopping bag drawer checkout button directly to this new backend transaction architecture.