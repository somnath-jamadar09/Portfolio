const express = require('express');
const router = express.Router();
const { query, get, run } = require('../db/database');

// GET /api/profile
router.get('/profile', async (req, res) => {
  try {
    const profile = await get('SELECT * FROM profile LIMIT 1');
    res.json({ success: true, data: profile });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await query('SELECT * FROM skills ORDER BY category, proficiency DESC');
    
    // Group by category
    const grouped = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, {});

    res.json({ success: true, data: skills, grouped });
  } catch (error) {
    console.error('Error fetching skills:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await query('SELECT * FROM projects ORDER BY created_order ASC');
    const parsedProjects = projects.map(p => {
      let highlights = [];
      try {
        highlights = JSON.parse(p.highlights);
      } catch (e) {
        highlights = [p.highlights];
      }
      return {
        ...p,
        highlights,
        techList: p.tech_stack.split(',').map(t => t.trim())
      };
    });
    res.json({ success: true, data: parsedProjects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/experience
router.get('/experience', async (req, res) => {
  try {
    const experiences = await query('SELECT * FROM experiences ORDER BY id DESC');
    const parsed = experiences.map(e => {
      let highlights = [];
      try {
        highlights = JSON.parse(e.highlights);
      } catch (err) {
        highlights = [e.highlights];
      }
      return {
        ...e,
        highlights,
        skillsList: e.skills_used.split(',').map(s => s.trim())
      };
    });
    res.json({ success: true, data: parsed });
  } catch (error) {
    console.error('Error fetching experience:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/education
router.get('/education', async (req, res) => {
  try {
    const education = await query('SELECT * FROM education ORDER BY id ASC');
    res.json({ success: true, data: education });
  } catch (error) {
    console.error('Error fetching education:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/achievements
router.get('/achievements', async (req, res) => {
  try {
    const achievements = await query('SELECT * FROM achievements ORDER BY id ASC');
    const certifications = await query('SELECT * FROM certifications ORDER BY id ASC');
    res.json({ success: true, data: { achievements, certifications } });
  } catch (error) {
    console.error('Error fetching achievements:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/contact
router.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Please provide name, email, and message.'
      });
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address.'
      });
    }

    const result = await run(
      `INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)`,
      [name.trim(), email.trim(), (subject || 'General Inquiry').trim(), message.trim()]
    );

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Somnath will get back to you shortly.',
      contactId: result.id
    });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ success: false, error: 'Failed to submit message.' });
  }
});

// GET /api/messages (admin / portfolio message hub)
router.get('/messages', async (req, res) => {
  try {
    const messages = await query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json({ success: true, data: messages });
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/messages/:id/read
router.put('/messages/:id/read', async (req, res) => {
  try {
    const { id } = req.params;
    await run('UPDATE contacts SET is_read = 1 WHERE id = ?', [id]);
    res.json({ success: true, message: 'Message marked as read' });
  } catch (error) {
    console.error('Error updating message:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/messages/:id
router.delete('/messages/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await run('DELETE FROM contacts WHERE id = ?', [id]);
    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/analytics/visit
router.post('/analytics/visit', async (req, res) => {
  try {
    const { page = 'home' } = req.body;
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const ip = req.ip || req.connection.remoteAddress || '127.0.0.1';

    await run(
      'INSERT INTO visitor_analytics (page, ip_hash, user_agent) VALUES (?, ?, ?)',
      [page, Buffer.from(ip).toString('base64').substring(0, 12), userAgent.substring(0, 120)]
    );

    const statsRow = await get('SELECT COUNT(*) as totalVisits FROM visitor_analytics');
    const messagesRow = await get('SELECT COUNT(*) as totalMessages FROM contacts');

    res.json({
      success: true,
      stats: {
        totalVisits: statsRow ? statsRow.totalVisits : 1,
        totalMessages: messagesRow ? messagesRow.totalMessages : 0
      }
    });
  } catch (error) {
    console.error('Error logging visit:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/stats
router.get('/stats', async (req, res) => {
  try {
    const visits = await get('SELECT COUNT(*) as count FROM visitor_analytics');
    const messages = await get('SELECT COUNT(*) as count FROM contacts');
    const projects = await get('SELECT COUNT(*) as count FROM projects');
    const achievements = await get('SELECT COUNT(*) as count FROM achievements');

    res.json({
      success: true,
      data: {
        totalVisits: visits.count,
        totalMessages: messages.count,
        totalProjects: projects.count,
        totalAchievements: achievements.count,
        cgpa: '8.00+',
        yearsActive: '2023 - Present'
      }
    });
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
