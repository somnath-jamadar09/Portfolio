import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Github, Linkedin, Phone, MapPin } from 'lucide-react';
import { api } from '../services/api';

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
      setSuccessMsg(response.message || 'Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
      if (onMessageSent) onMessageSent();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm text-slate-200 placeholder-slate-600 outline-none transition-all border";
  const inputStyle = { background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' };

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium border"
            style={{ background: 'rgba(59,130,246,0.08)', borderColor: 'rgba(59,130,246,0.2)', color: '#60A5FA' }}>
            Contact
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Get in Touch
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm lg:text-base max-w-lg mx-auto">
            Open to Backend SDE, Distributed Systems, and Full-Stack roles. Let's connect!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8">

          {/* Info column */}
          <div className="lg:col-span-2 space-y-3.5 sm:space-y-4">
            {[
              { icon: <Mail className="w-4 h-4" />, label: 'Email', value: 'jamadarsomnath0930@gmail.com', href: 'mailto:jamadarsomnath0930@gmail.com', color: '#3B82F6' },
              { icon: <Phone className="w-4 h-4" />, label: 'Phone', value: '+91 9545737051', href: 'tel:+919545737051', color: '#34D399' },
              { icon: <MapPin className="w-4 h-4" />, label: 'Location', value: 'Pune, Maharashtra · Immediate Joiner', href: null, color: '#F59E0B' },
            ].map((item, i) => (
              <div key={i} className="rounded-xl p-3.5 sm:p-4 border flex items-center gap-3 sm:gap-4 transition-all"
                style={{ background: 'rgba(8,15,30,0.8)', borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="p-2.5 rounded-xl shrink-0" style={{ background: `${item.color}15`, color: item.color }}>
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-mono text-slate-500 mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-xs sm:text-sm text-slate-200 hover:text-white transition-colors truncate block font-medium">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-xs sm:text-sm text-slate-300 font-medium break-words block">{item.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="rounded-xl p-3.5 sm:p-4 border space-y-3"
              style={{ background: 'rgba(8,15,30,0.8)', borderColor: 'rgba(255,255,255,0.06)' }}>
              <p className="text-[10px] font-mono text-slate-500">Profiles</p>
              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <a href="https://github.com/somnath-jamadar09" target="_blank" rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white transition-all border hover:border-white/20 bg-white/3 hover:bg-white/6"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  <Github className="w-4 h-4 shrink-0" /> <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/somnath-jamadar" target="_blank" rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white transition-all border hover:border-blue-500/30"
                  style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(59,130,246,0.05)' }}>
                  <Linkedin className="w-4 h-4 text-blue-400 shrink-0" /> <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl p-5 sm:p-8 border space-y-4 sm:space-y-5"
              style={{ background: 'rgba(8,15,30,0.85)', borderColor: 'rgba(59,130,246,0.1)' }}>

              <div className="pb-3.5 sm:pb-4 border-b border-white/6">
                <h3 className="text-base sm:text-lg font-bold text-white">Send a Message</h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Responses within 24 hours</p>
              </div>

              {successMsg && (
                <div className="p-3.5 sm:p-4 rounded-xl border flex items-start gap-3"
                  style={{ background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.2)' }}>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-400">Message Sent!</p>
                    <p className="text-xs text-emerald-400/70 mt-0.5">{successMsg}</p>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="p-3.5 sm:p-4 rounded-xl border flex items-start gap-3"
                  style={{ background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.2)' }}>
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-400">Error</p>
                    <p className="text-xs text-red-400/70 mt-0.5">{errorMsg}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-400">Name *</label>
                    <input
                      type="text" required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className={inputClass}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-400">Email *</label>
                    <input
                      type="email" required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className={inputClass}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-400">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Backend SDE Role / Project Collaboration"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-400">Message *</label>
                  <textarea
                    required rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your message or inquiry..."
                    className={inputClass + ' resize-none'}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 sm:py-3.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
                  style={{ background: loading ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #3B82F6, #6D28D9)', boxShadow: loading ? 'none' : '0 8px 24px rgba(59,130,246,0.2)' }}
                >
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 shrink-0" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
