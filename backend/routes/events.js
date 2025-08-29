const express = require('express');
const router = express.Router();
const { db } = require('../database/init');
const { authenticateToken } = require('../middleware/auth');

// GET all events
router.get('/', async (req, res) => {
  try {
    db.all(
      'SELECT * FROM events WHERE is_active = 1 ORDER BY event_date ASC',
      (err, rows) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }
        
        const formattedEvents = rows.map(event => ({
          id: event.id,
          title: event.title,
          venue: event.venue,
          city: event.city,
          country: event.country,
          event_date: event.event_date,
          event_end_date: event.event_end_date,
          description: event.description,
          ticket_url: event.ticket_url,
          image_url: event.image_url,
          day: formatEventDay(event.event_date),
          month: formatEventMonth(event.event_date)
        }));
        
        res.json(formattedEvents);
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// GET upcoming events (future dates only)
router.get('/upcoming', async (req, res) => {
  try {
    const now = new Date().toISOString();
    
    db.all(
      'SELECT * FROM events WHERE event_date > ? AND is_active = 1 ORDER BY event_date ASC',
      [now],
      (err, rows) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }
        
        const formattedEvents = rows.map(event => ({
          id: event.id,
          title: event.title,
          venue: event.venue,
          city: event.city,
          country: event.country,
          event_date: event.event_date,
          event_end_date: event.event_end_date,
          description: event.description,
          ticket_url: event.ticket_url,
          image_url: event.image_url,
          day: formatEventDay(event.event_date),
          month: formatEventMonth(event.event_date)
        }));
        
        res.json(formattedEvents);
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// GET events by location
router.get('/location/:city', async (req, res) => {
  try {
    const { city } = req.params;
    
    db.all(
      'SELECT * FROM events WHERE city LIKE ? AND is_active = 1 ORDER BY event_date ASC',
      [`%${city}%`],
      (err, rows) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }
        
        const formattedEvents = rows.map(event => ({
          id: event.id,
          title: event.title,
          venue: event.venue,
          city: event.city,
          country: event.country,
          event_date: event.event_date,
          event_end_date: event.event_end_date,
          description: event.description,
          ticket_url: event.ticket_url,
          image_url: event.image_url,
          day: formatEventDay(event.event_date),
          month: formatEventMonth(event.event_date)
        }));
        
        res.json(formattedEvents);
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// GET event by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    db.get(
      'SELECT * FROM events WHERE id = ? AND is_active = 1',
      [id],
      (err, row) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }
        
        if (!row) {
          return res.status(404).json({ error: 'Event not found' });
        }
        
        const formattedEvent = {
          id: row.id,
          title: row.title,
          venue: row.venue,
          city: row.city,
          country: row.country,
          event_date: row.event_date,
          event_end_date: row.event_end_date,
          description: row.description,
          ticket_url: row.ticket_url,
          image_url: row.image_url,
          day: formatEventDay(row.event_date),
          month: formatEventMonth(row.event_date)
        };
        
        res.json(formattedEvent);
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// POST new event (admin only)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      title,
      venue,
      city,
      country,
      event_date,
      event_end_date,
      description,
      ticket_url,
      image_url
    } = req.body;
    
    if (!title || !venue || !city || !country || !event_date) {
      return res.status(400).json({ 
        error: 'Title, venue, city, country, and event_date are required' 
      });
    }
    
    db.run(
      `INSERT INTO events (
        title, venue, city, country, event_date, event_end_date,
        description, ticket_url, image_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title, venue, city, country, event_date, event_end_date || null,
        description || null, ticket_url || null, image_url || null
      ],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }
        
        // Get the newly created event
        db.get(
          'SELECT * FROM events WHERE id = ?',
          [this.lastID],
          (err, row) => {
            if (err) {
              return res.status(500).json({ error: 'Database error', details: err.message });
            }
            
            const formattedEvent = {
              id: row.id,
              title: row.title,
              venue: row.venue,
              city: row.city,
              country: row.country,
              event_date: row.event_date,
              event_end_date: row.event_end_date,
              description: row.description,
              ticket_url: row.ticket_url,
              image_url: row.image_url,
              day: formatEventDay(row.event_date),
              month: formatEventMonth(row.event_date)
            };
            
            res.status(201).json(formattedEvent);
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// PUT update event (admin only)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      venue,
      city,
      country,
      event_date,
      event_end_date,
      description,
      ticket_url,
      image_url
    } = req.body;
    
    db.run(
      `UPDATE events SET 
        title = ?, venue = ?, city = ?, country = ?, event_date = ?, event_end_date = ?,
        description = ?, ticket_url = ?, image_url = ?
      WHERE id = ?`,
      [
        title, venue, city, country, event_date, event_end_date,
        description, ticket_url, image_url, id
      ],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }
        
        if (this.changes === 0) {
          return res.status(404).json({ error: 'Event not found' });
        }
        
        res.json({ message: 'Event updated successfully' });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// DELETE event (admin only)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    db.run(
      'UPDATE events SET is_active = 0 WHERE id = ?',
      [id],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }
        
        if (this.changes === 0) {
          return res.status(404).json({ error: 'Event not found' });
        }
        
        res.json({ message: 'Event deleted successfully' });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Helper functions for date formatting
function formatEventDay(dateString) {
  const date = new Date(dateString);
  return date.getDate().toString().padStart(2, '0');
}

function formatEventMonth(dateString) {
  const date = new Date(dateString);
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 
                  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return months[date.getMonth()];
}

module.exports = router;
