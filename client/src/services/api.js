import { resumeData } from '../data/resumeData';

// In production: use VITE_API_URL pointing to Render backend
// In development: use Vite proxy at /api (no env var needed)
const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

export const api = {
  // Get Profile
  getProfile: async () => {
    try {
      const res = await fetch(`${API_BASE}/profile`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return data.data || resumeData.profile;
    } catch (err) {
      console.warn('API fallback for profile:', err);
      return resumeData.profile;
    }
  },

  // Get Skills
  getSkills: async () => {
    try {
      const res = await fetch(`${API_BASE}/skills`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return data.data && data.data.length ? data.data : resumeData.skills;
    } catch (err) {
      console.warn('API fallback for skills:', err);
      return resumeData.skills;
    }
  },

  // Get Projects
  getProjects: async () => {
    try {
      const res = await fetch(`${API_BASE}/projects`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return data.data && data.data.length ? data.data : resumeData.projects;
    } catch (err) {
      console.warn('API fallback for projects:', err);
      return resumeData.projects;
    }
  },

  // Get Experience
  getExperience: async () => {
    try {
      const res = await fetch(`${API_BASE}/experience`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return data.data && data.data.length ? data.data : resumeData.experiences;
    } catch (err) {
      console.warn('API fallback for experience:', err);
      return resumeData.experiences;
    }
  },

  // Get Education
  getEducation: async () => {
    try {
      const res = await fetch(`${API_BASE}/education`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return data.data && data.data.length ? data.data : resumeData.education;
    } catch (err) {
      console.warn('API fallback for education:', err);
      return resumeData.education;
    }
  },

  // Get Achievements & Certifications
  getAchievements: async () => {
    try {
      const res = await fetch(`${API_BASE}/achievements`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return {
        achievements: data.data?.achievements || resumeData.achievements,
        certifications: data.data?.certifications || resumeData.certifications
      };
    } catch (err) {
      console.warn('API fallback for achievements:', err);
      return {
        achievements: resumeData.achievements,
        certifications: resumeData.certifications
      };
    }
  },

  // Send Contact Message
  sendContact: async (messageData) => {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messageData)
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || 'Failed to submit message');
    }
    return json;
  },

  // Get All Messages (Live Inbox)
  getMessages: async () => {
    try {
      const res = await fetch(`${API_BASE}/messages`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return data.data || [];
    } catch (err) {
      console.warn('API error fetching messages:', err);
      return [];
    }
  },

  // Delete Message
  deleteMessage: async (id) => {
    const res = await fetch(`${API_BASE}/messages/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  // Log visitor visit
  logVisit: async (page = 'home') => {
    try {
      const res = await fetch(`${API_BASE}/analytics/visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page })
      });
      return await res.json();
    } catch (err) {
      return { stats: { totalVisits: 1, totalMessages: 1 } };
    }
  },

  // Get live stats
  getStats: async () => {
    try {
      const res = await fetch(`${API_BASE}/stats`);
      const data = await res.json();
      return data.data;
    } catch (err) {
      return null;
    }
  }
};
