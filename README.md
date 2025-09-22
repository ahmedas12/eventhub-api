# Kalvium EventHub API

Minimal Node.js + Express backend for managing events (create + list).  
Ready for local use and deployment to Render.

## Features implemented
- `POST /api/events` — create a new event (required fields: `title`, `date`, `location`, `maxAttendees`, optional: `description`)
  - `eventId` generated as `EVT-<timestamp>`
  - `currentAttendees` defaults to `0`
  - `status` defaults to `"upcoming"`
  - Persists to `data/events.json`
- `GET /api/events` — returns all events from `data/events.json`
- CORS enabled for easy frontend integration
- Basic error handling for file operations

## Files included
- `server.js` — entry point
- `routes/events.js` — event routes
- `data/events.json` — persisted events (initially empty)
- `package.json` — dependencies and start script
- `README.md` — this file

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start server:
   ```bash
   npm start
   ```
   Server will listen on `process.env.PORT || 3000`.

## API docs & sample requests

### Create event
`POST /api/events`
- Body (JSON):
  ```json
  {
    "title": "My Event",
    "description": "Optional description",
    "date": "2025-10-01T18:00:00.000Z",
    "location": "Mangalore",
    "maxAttendees": 100
  }
  ```
- Response: `201 Created` with the created event object.

### Get all events
`GET /api/events`
- Response: `200 OK` JSON array of events.

## Deploying to Render
1. Push this repository to GitHub.
2. On Render.com create a new **Web Service**.
3. Set:
   - Name: `event-api-<yourname>`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Port: Render sets `PORT` automatically; the app reads from `process.env.PORT`.
4. Deploy and test the endpoints (use Postman or curl).
   Example `curl` to create event:
   ```bash
   curl -X POST https://<your-service>.onrender.com/api/events \
     -H "Content-Type: application/json" \
     -d '{"title":"Test","date":"2025-10-01T18:00:00Z","location":"Mangalore","maxAttendees":50}'
   ```

## Notes & caveats
- `data/events.json` is a file-based store for simplicity (meant for the challenge). For production use replace with a database.
- If `data/events.json` is missing or corrupted, the server will respond with an error on read. The code handles missing file by creating an empty list automatically on writes.
- Include screenshots of Postman and Render dashboard in a PDF as required by your submission instructions. (This ZIP contains a placeholder instructions file where you can add screenshots.)

## Troubleshooting
- Permission errors: ensure node process has write permission to `data/` folder.
- JSON parse errors: delete or fix `data/events.json` if it becomes malformed.

## Contact / Author
- Replace author field in `package.json` as needed.
