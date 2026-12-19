# IssueFlow – MERN Issue Tracking System

IssueFlow is a full-stack issue tracker for creating, editing, searching, filtering and resolving software issues.

## Features
- Create, view, edit and delete issues
- Search by title or description; filter by status
- Priority and status badges; summary dashboard
- Client-side and server-side validation
- Responsive interface, loading and error states

## Tech stack
MongoDB Atlas, Mongoose, Express.js, React.js, Node.js, Vite, Axios, CSS.

## Architecture
React client → Axios HTTP requests → Express REST API → Mongoose → MongoDB Atlas.

## Local setup
Requires Node.js 20.19+ or 22.12+ and npm, plus a MongoDB Atlas database.

1. Run `npm install` at the root.
2. Run `npm run install:all` at the root.
3. Copy `server/.env.example` to `server/.env` and fill in your own `MONGODB_URI`.
4. Optionally copy `client/.env.example` to `client/.env`.
5. Run `npm run dev` at the root.
6. Open `http://localhost:5173`.

The backend runs on `http://localhost:5000`; health check: `/api/health`.

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/issues | List issues |
| POST | /api/issues | Create issue |
| PUT | /api/issues/:id | Update issue |
| DELETE | /api/issues/:id | Delete issue |

Example POST JSON:
```json
{"title":"Fix login form","description":"Button is unresponsive","priority":"High","status":"Open"}
```

## Tests
Run `npm test` at the root for validation tests. Manually verify create/edit/delete, search, filters, invalid input and MongoDB persistence. Add your actual test outcomes before submitting.

## Screenshots / demo
Add your actual screenshots to `screenshots/` and embed them here. Add a demo URL if deployed.

## Code0 development experience
**Required before submission:** Use the Frigga Code0 VS Code extension in real development. Document 3–5 activities in `CODE0_USAGE.md`, with your actual prompts, suggestions, independent verification and outcomes. Do not claim AI tool activities that did not happen.

## Known limitations
- Single shared workspace, no login or permissions.
- No pagination; suitable for small issue lists.
- No file attachments.

## Security
Never commit `.env`, API keys, passwords or MongoDB connection credentials. For production, restrict CORS to the deployed frontend origin and configure MongoDB network access appropriately.
