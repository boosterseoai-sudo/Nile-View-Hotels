# ናይል ቪው ሆቴል (Nile View Hotels) — HTML, CSS, JavaScript & Java Backend

This directory contains the complete standalone **Java 21 / Spring Boot 3** backend paired with a pure **HTML5, CSS3, and Vanilla JavaScript** frontend.

## Structure
- `pom.xml` — Maven build (Spring Boot Web, Spring Data JPA, Jakarta Validation, H2 & PostgreSQL drivers)
- `src/main/java/com/nileviewhotels/`
  - `NileViewHotelsApplication.java` — Main application entry point
  - `controller/HotelApiController.java` — REST endpoints (`/api/health`, `/api/properties`, `/api/availability`, `/api/reservations`, `/api/services`, `/api/concierge`)
  - `service/HotelCatalogService.java` — Bahir Dar (5 rooms, 6 meeting halls), Gondar (4 rooms, 3 meeting rooms), Debre Tabor (2 rooms, 1 hall) & special offers
  - `service/ConciergeService.java` — Server-side Gemini concierge proxy reading `GEMINI_API_KEY`
  - `model/` & `repository/` — JPA persistence for reservation enquiries and spa/guest service requests
- `src/main/resources/static/`
  - `index.html`, `css/styles.css`, `js/app.js` — Complete luxury UI without React/Node build dependencies

## Running Locally
1. Copy the shared image assets into static resources:
   ```bash
   mkdir -p src/main/resources/static/assets/aistudio src/main/resources/static/src/assets/images
   cp -r ../public/assets/aistudio/* src/main/resources/static/assets/aistudio/
   cp -r ../src/assets/images/* src/main/resources/static/src/assets/images/
   ```
2. Optional: export `GEMINI_API_KEY="your-key"` for live AI Concierge answers.
3. Run with Maven (requires JDK 21+ and Maven 3.9+):
   ```bash
   mvn spring-boot:run
   ```
4. Open `http://localhost:8080`.
