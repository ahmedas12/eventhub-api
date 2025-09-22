const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const router = express.Router();
const DATA_FILE = path.join(__dirname, '..', 'data', 'events.json');

// helper to read events
async function readEvents() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error('events.json is not an array');
    return data;
  } catch (err) {
    // If file doesn't exist, return empty array
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeEvents(events) {
  await fs.mkdir(path.join(__dirname, '..', 'data'), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(events, null, 2), 'utf8');
}

// GET /api/events - return list of events
router.get('/', async (req, res) => {
  try {
    const events = await readEvents();
    res.json(events);
  } catch (err) {
    console.error('Failed to read events:', err);
    res.status(500).json({ error: 'Failed to read events' });
  }
});

// POST /api/events - create new event
router.post('/', async (req, res) => {
  try {
    const { title, description, date, location, maxAttendees } = req.body;

    // Validation
    if (!title || !date || !location || maxAttendees === undefined) {
      return res.status(400).json({ error: 'Missing required fields. Required: title, date, location, maxAttendees' });
    }

    const maxAtt = Number(maxAttendees);
    if (!Number.isInteger(maxAtt) || maxAtt <= 0) {
      return res.status(400).json({ error: 'maxAttendees must be a positive integer' });
    }

    // Build event object
    const event = {
      eventId: `EVT-${Date.now()}`,
      title: String(title),
      description: description ? String(description) : '',
      date: String(date),
      location: String(location),
      maxAttendees: maxAtt,
      currentAttendees: 0,
      status: 'upcoming',
      createdAt: new Date().toISOString()
    };

    const events = await readEvents();
    events.push(event);
    await writeEvents(events);

    // Return the newly created event
    res.status(201).json(event);
  } catch (err) {
    console.error('Failed to create event:', err);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

module.exports = router;
