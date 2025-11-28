# TECH_NOTES.md

## What was built
A minimal Customer Portal POC with:
- Express backend for authentication and bookings endpoints.
- Next.js frontend for login, bookings list, booking detail, attachments preview, and messages.
- Messages are persisted in a local JSON DB (lowdb).
- Demonstrated a real ServiceM8 API call (company endpoint) using server-side API key.

## Approach & reasoning
- Prioritized functionality over styling: get login → list → detail → attachments → messaging working.
- Use simple JSON store to minimize setup time while preserving persistence.
- Keep ServiceM8 API calls server-side to protect API Key.
- Minimal session handling through httpOnly cookie set by backend.

## Assumptions
- Candidate time-limited: OAuth full flow for ServiceM8 is out of scope; we use API Key calls server-side for demonstration.
- Customer identifier in the brief (email + phone) used to mock authentication.
- Bookings are mapped to ServiceM8 Job/JobActivity resources in a real integration; POC structures them in simplified form.

## Potential improvements
- Replace lowdb with PostgreSQL or SQLite for production.
- Implement ServiceM8 OAuth for per-user auth if required by partner program.
- Proper mapping of ServiceM8 client → user accounts and real job listings.
- Add file streaming and authorization checks for attachments.
- Add optimistic UI, input validation, pagination, and E2E tests.

## How AI assisted
- Used AI to scaffold initial server + client files, write routes and documentation, and outline test data and deliverables.
- AI accelerated prototyping (snippets, design choices, sample error handling).

## How to run (local)
1. Clone repo
2. Backend
   - `cd backend`
   - `npm install`
   - Create `.env` with:
     ```
     SERVICEM8_API_KEY=your_key_here
     SERVICEM8_BASE=https://api.servicem8.com
     ```
   - `node server.js`
3. Frontend
   - `cd frontend`
   - `npm install`
   - `npm run dev` (Next.js runs on :3000)
4. Visit `http://localhost:3000/login` and create / login using any email+phone.

## Account
test@gmail.com
52313567

## ServiceM8
Create a record in ServiceM8 in order to display records on the portal.


