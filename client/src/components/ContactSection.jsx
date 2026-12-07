import React, { useState, useEffect } from 'react';
import {
  Send,
  Copy,
  Check,
  MapPin,
  Clock,
  Github,
  Linkedin,
  ArrowUpRight,
  MessageSquare,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import ChapterHeader from './ChapterHeader';
import { api } from '../services/api';
import { eventBus, showToast } from '../context/PrefsContext';

export default function ContactSection({ profile, onMessageSent, onOpenMessages }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');

  const email = profile?.email || 'jamadarsomnath0930@gmail.com';
  const phone = profile?.phone || '+91 9545737051';

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        setIstTime(
          now.toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })
        );
      } catch {
        setIstTime('');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      showToast('Email copied to clipboard', 'success', 1800);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast('Select the email address to copy', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.message.trim().length < 20) {
      setResult({ ok: false, text: 'Please write at least 20 characters so I have enough context.' });
      eventBus.emit('contact:error');
      return;
    }

    setSending(true);
    setResult(null);
    try {
      const response = await api.sendContact(formData);
      setResult({
        ok: true,
        text: response.message || "Thanks — your message is on its way. I'll reply soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      eventBus.emit('contact:sent', formData);
      showToast('Message delivered (201 Created)', 'success');
      if (onMessageSent) onMessageSent();

      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#34E58C', '#5CC8FF', '#7DF0B5', '#A8E05F'],
      });
    } catch (err) {
      setResult({
        ok: false,
        text: err.message || 'Your message could not be sent right now. Please email directly.',
      });
      eventBus.emit('contact:error');
      showToast('Failed to send message', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-section="contact"
      data-station="response"
      data-station-side="1"
      className="relative section-y contact"
    >
      <div className="container-x">
        <ChapterHeader
          id="contact-title"
          numeral="07"
          eyebrow="07 — POST /contact"
          title="Let's build the next request."
          narration="Open to Full-Time Backend SDE, Java/Spring Boot, and Full-Stack roles."
        />

        <div className="contact__layout">
          <div className="contact__stage" aria-hidden="true" data-stage="response" />

          {/* Request Body Form */}
          <form className="contact__form glass" onSubmit={handleSubmit} data-state={sending ? 'sending' : 'idle'}>
            <div className="contact__form-head" aria-hidden="true">
              <span className="contact__request">Request body</span>
              <span className="text-[#9dadbe]">* Required</span>
            </div>

            <div className="contact__fields">
              <div className="contact__field">
                <label className="contact__label" htmlFor="contact-name">
                  <span>
                    Name<span className="contact__req">*</span>
                  </span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact__input"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="contact__field">
                <label className="contact__label" htmlFor="contact-email">
                  <span>
                    Email<span className="contact__req">*</span>
                  </span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact__input"
                  required
                  maxLength={254}
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="contact__field contact__field--full">
                <label className="contact__label" htmlFor="contact-subject">
                  <span>Subject</span>
                  <span className="contact__opt">Optional</span>
                </label>
                <select
                  id="contact-subject"
                  className="contact__input contact__select"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                >
                  <option value="">Choose a topic</option>
                  <option value="Full-Time SDE Opportunity">Full-Time SDE Opportunity</option>
                  <option value="Backend / Spring Boot Role">Backend / Spring Boot Role</option>
                  <option value="Full-Stack Collaboration">Full-Stack Collaboration</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="contact__field contact__field--full">
                <label className="contact__label" htmlFor="contact-message">
                  <span>
                    Message<span className="contact__req">*</span>
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  className="contact__input contact__textarea"
                  rows={5}
                  required
                  minLength={20}
                  maxLength={2000}
                  placeholder="Tell me about the role, distributed systems challenge, or project…"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                <div className="contact__meta">
                  <span>At least 20 characters</span>
                  <span className={formData.message.length >= 20 ? 'text-[#7df0b5]' : ''}>
                    {formData.message.length} / 2000
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-7 text-center lg:text-left">
              <button type="submit" disabled={sending} className="btn btn-primary w-full sm:w-auto sm:min-w-[200px]">
                <span>{sending ? 'Sending…' : 'Send message'}</span>
                <Send className="w-4 h-4" />
              </button>
              <p className="text-xs text-[#9dadbe] max-w-[30ch] leading-relaxed">
                Stored securely in the portfolio SQLite API — instant confirmation.
              </p>
            </div>

            {result && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-xl p-4 text-sm flex flex-wrap items-center gap-3 border ${
                  result.ok
                    ? 'bg-[#34e58c12] border-[#34e58c55] text-[#e4ecf3]'
                    : 'bg-[#ff7a6614] border-[#ff7a6661] text-[#ff7a66]'
                }`}
              >
                {result.ok && (
                  <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#34e58c22] border border-[#34e58c66] text-[#7df0b5]">
                    201 Created
                  </span>
                )}
                <span>{result.text}</span>
              </div>
            )}
          </form>

          {/* Direct Line Details */}
          <div className="contact__details card">
            <div className="contact__details-head">
              <h3 className="contact__details-title">Direct line</h3>
              <p className="contact__availability">
                <span className="live-dot" aria-hidden="true" />
                <span className="contact__code">200 OK</span>
                <span>Pune, India · Immediate Joiner</span>
              </p>
            </div>

            <dl className="contact__dl">
              <div className="contact__row contact__row--full">
                <dt className="contact__dt">Email</dt>
                <dd className="contact__email-row">
                  <a className="contact__email" href={`mailto:${email}`}>
                    <span className="contact__email-text">{email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn btn-ghost btn-icon"
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#34e58c]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </dd>
              </div>

              <div className="contact__row">
                <dt className="contact__dt">Phone</dt>
                <dd>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2.5 text-[#e4ecf3] hover:text-[#7df0b5] transition-colors font-semibold"
                  >
                    <span className="px-2 py-0.5 rounded-full border border-[#1b283a] font-mono text-[10px] text-[#9dadbe]">
                      IN
                    </span>
                    <span>{phone}</span>
                  </a>
                </dd>
              </div>

              <div className="contact__row">
                <dt className="contact__dt">Location</dt>
                <dd className="space-y-1">
                  <p className="flex items-center gap-2 text-[#e4ecf3] font-medium text-sm">
                    <MapPin className="w-4 h-4 text-[#9dadbe]" />
                    <span>{profile?.location || 'Pune, Maharashtra, India'}</span>
                  </p>
                  {istTime && (
                    <p className="flex items-center gap-2 font-mono text-xs text-[#9dadbe]">
                      <Clock className="w-3.5 h-3.5 text-[#9dadbe]" />
                      <span className="text-[#7df0b5]">{istTime}</span> local time (IST)
                    </p>
                  )}
                </dd>
              </div>

              <div className="contact__row contact__row--full">
                <dt className="contact__dt">Elsewhere</dt>
                <dd>
                  <ul className="contact__socials">
                    <li>
                      <a
                        className="contact__social"
                        href={profile?.linkedin_url || 'https://www.linkedin.com/in/somnath-jamadar'}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="w-4 h-4" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-4 h-4 text-[#9dadbe]" />
                      </a>
                    </li>
                    <li>
                      <a
                        className="contact__social"
                        href={profile?.github_url || 'https://github.com/somnath-jamadar09'}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-4 h-4 text-[#9dadbe]" />
                      </a>
                    </li>
                  </ul>
                </dd>
              </div>
            </dl>

            {onOpenMessages && (
              <div className="pt-5 border-t border-[#1b283a] flex flex-col sm:flex-row items-center justify-center lg:justify-between gap-3 text-center lg:text-left">
                <button type="button" onClick={onOpenMessages} className="btn btn-ghost w-full sm:w-auto">
                  <MessageSquare className="w-4 h-4 text-[#5cc8ff]" />
                  <span>Open Message Hub</span>
                </button>
                <p className="text-xs text-[#9dadbe]">View live inquiries stored in the SQLite backend.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
