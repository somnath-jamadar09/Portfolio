import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle, Github, Linkedin, Phone, MapPin, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

const ContactSection = ({ onMessageSent }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const response = await api.sendContact(formData);
      setSuccessMsg(response.message || 'Message sent successfully! I will reply within 24 hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      if (onMessageSent) onMessageSent();

      // Confetti celebration
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#4F46E5', '#10B981', '#F59E0B']
      });
    } catch (err) {
      setErrorMsg(err.message || 'Failed to send message. Please try again or email directly.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm text-slate-800 placeholder-slate-400 bg-slate-50 border border-slate-200/90 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <section id="contact" className="py-12 sm:py-16 relative overflow-hidden bg-slate-50/50">

      {/* Decorative ambient background accents */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold border border-blue-200 bg-blue-50 text-blue-700 shadow-2xs">
            <Mail className="w-3.5 h-3.5" />
            Let's Collaborate
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto">
            Open to Full-Time Backend SDE, Distributed Systems, and Full-Stack Engineering roles. Immediate joiner.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Info column (2 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { icon: <Mail className="w-5 h-5" />, label: 'Direct Email', value: 'jamadarsomnath0930@gmail.com', href: 'mailto:jamadarsomnath0930@gmail.com', color: '#2563EB', bg: 'bg-blue-50', border: 'border-blue-200' },
              { icon: <Phone className="w-5 h-5" />, label: 'Phone / WhatsApp', value: '+91 9545737051', href: 'tel:+919545737051', color: '#059669', bg: 'bg-emerald-50', border: 'border-emerald-200' },
              { icon: <MapPin className="w-5 h-5" />, label: 'Primary Location', value: 'Pune, Maharashtra, India', href: null, color: '#D97706', bg: 'bg-amber-50', border: 'border-amber-200' },
            ].map((item, i) => (
              <div 
                key={i} 
                className="rounded-2xl p-4 sm:p-5 bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex items-center gap-4"
              >
                <div className={`p-3 rounded-xl shrink-0 ${item.bg} ${item.border} border`} style={{ color: item.color }}>
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-mono text-slate-500 font-semibold mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-xs sm:text-sm text-slate-800 hover:text-blue-600 transition-colors font-bold truncate block">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-xs sm:text-sm text-slate-800 font-bold block">{item.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Social links card */}
            <div className="rounded-2xl p-5 bg-white border border-slate-200/90 shadow-sm space-y-3">
              <p className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider">Social & Code Profiles</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="https://github.com/somnath-jamadar09" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all shadow-2xs"
                >
                  <Github className="w-4 h-4 shrink-0" />
                  <span>GitHub</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/somnath-jamadar" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all shadow-2xs"
                >
                  <Linkedin className="w-4 h-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form column (3 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="rounded-2xl p-6 sm:p-8 bg-white border border-slate-200/90 shadow-xl shadow-slate-100/90 space-y-5">

              <div className="pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Send an Direct Message</h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Direct to Somnath's inbox · Fast response</p>
              </div>

              {successMsg && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-emerald-800">Message Dispatched!</p>
                    <p className="text-xs text-emerald-700 mt-0.5">{successMsg}</p>
                  </div>
                </motion.div>
              )}

              {errorMsg && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-red-800">Delivery Error</p>
                    <p className="text-xs text-red-700 mt-0.5">{errorMsg}</p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                    <input
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                    <input
                      type="email" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rahul@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Full-Time SDE Backend Opportunity"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Message *</label>
                  <textarea
                    required 
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about the role, team, or project requirements..."
                    className={inputClass + ' resize-none'}
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
                  style={{ background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)' }}
                >
                  {loading ? (
                    <span>Transmitting Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 shrink-0" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
