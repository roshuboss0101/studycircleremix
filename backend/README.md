# StudyCircle backend modules

The repository is organized into two top-level application areas:

- `frontend/` — the React/Vite app
- `backend/` — these backend feature contracts

This folder contains the backend boundaries for each StudyCircle feature. The modules define the data and operations the frontend will need; database and authentication wiring can be added behind these boundaries later.

Modules:

- `auth.ts` — sign-in, sign-out, sessions
- `profiles.ts` — student profile and subjects
- `groups.ts` — study circles, members, and join requests
- `reels.ts` — reels feed and saved reels
- `assignments.ts` — assignment tracking
- `schedule.ts` — study sessions and RSVPs
- `notifications.ts` — notification centre

No secrets or database credentials belong in this folder. Put local values in an ignored `.env` file when a backend provider is connected.
