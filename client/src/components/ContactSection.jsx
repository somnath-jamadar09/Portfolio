import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  Github, 
  Linkedin, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  Database 
} from 'lucide-react';
import { api } from '../services/api';

const ContactSection = ({ onMessageSent, onOpenMessages }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const response = await api.sendContact(formData);
      setSuccessMsg(response.message || 'Message successfully sent and saved to SQLite Database!');
      setFormData({ name: '', email: '', subject: '', message: '' });
      if (onMessageSent) onMessageSent();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#F7F5F0]">
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#E8E2D5]/35 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE6DE] border border-[#DDD7CD] text-[#141619] text-xs font-mono font-semibold shadow-xs">
            <Mail className="w-3.5 h-3.5 text-[#141619]" />
            <span>Direct Communication</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#141619] tracking-tight">
            Get in <span className="text-[#141619] underline decoration-[#B8B2A6] underline-offset-8 decoration-2">Touch</span>
          </h2>
          <p className="text-[#4D515A] text-sm sm:text-base max-w-2xl mx-auto">
            Open for Backend Software Engineer, Distributed Systems, and Full-Stack development roles. Drop a message or reach out directly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Cards & Information */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="rounded-2xl bg-white/95 border border-[#DDD7CD] p-6 sm:p-7 backdrop-blur-xl shadow-lg space-y-5">
              <h3 className="text-xl font-bold text-[#141619] flex items-center gap-2">
                <span>Contact Channels</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              </h3>
              
              <p className="text-[#4D515A] text-xs sm:text-sm leading-relaxed font-normal">
                Whether you have an engineering opportunity, a hackathon collaboration, or a technical inquiry, my inbox is always open.
              </p>

              <div className="space-y-3 pt-2">
                
                {/* Email Item */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2 rounded-lg bg-[#EAE6DE] text-[#141619] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] font-mono text-[#6B7280] font-medium">Email Address</div>
                      <a 
                        href="mailto:jamadarsomnath0930@gmail.com" 
                        className="text-xs sm:text-sm font-mono text-[#141619] font-semibold hover:text-stone-700 transition-colors truncate block"
                      >
                        jamadarsomnath0930@gmail.com
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy('jamadarsomnath0930@gmail.com', 'email')}
                    className="p-2 rounded-lg bg-white text-[#383D47] hover:text-[#141619] hover:bg-[#F2EFE9] border border-[#DDD7CD] transition-colors shrink-0 ml-2 shadow-xs"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#EAE6DE] text-[#141619] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#6B7280] font-medium">Direct Phone / WhatsApp</div>
                      <a 
                        href="tel:+919545737051" 
                        className="text-xs sm:text-sm font-mono text-[#141619] font-semibold hover:text-emerald-700 transition-colors"
                      >
                        +91 9545737051
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy('+919545737051', 'phone')}
                    className="p-2 rounded-lg bg-white text-[#383D47] hover:text-[#141619] hover:bg-[#F2EFE9] border border-[#DDD7CD] transition-colors shrink-0 ml-2 shadow-xs"
                    title="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] shadow-xs">
                  <div className="p-2 rounded-lg bg-[#EAE6DE] text-[#141619] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#6B7280] font-medium">Current Location</div>
                    <div className="text-xs sm:text-sm font-mono text-[#141619] font-semibold">Pune, Maharashtra, India</div>
                  </div>
                </div>

              </div>

              {/* Social Profiles */}
              <div className="pt-4 border-t border-[#EFECE6] flex items-center justify-between gap-3">
                <a
                  href="https://github.com/somnath-jamadar09"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#EFECE6] hover:bg-[#E5E0D8] text-xs font-mono text-[#141619] border border-[#DDD7CD] font-semibold transition-all shadow-xs"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/somnath-jamadar"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#EFECE6] hover:bg-[#E5E0D8] text-xs font-mono text-[#141619] border border-[#DDD7CD] font-semibold transition-all shadow-xs"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

            </div>

            {/* Live Database Messages Trigger Box */}
            <div 
              onClick={onOpenMessages}
              className="p-4 rounded-2xl bg-white/95 border border-[#DDD7CD] hover:border-[#141619] cursor-pointer shadow-md hover:shadow-xl transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#F7F5F0] text-[#141619] border border-[#DDD7CD]">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#141619]">Database Message Hub</h4>
                  <p className="text-[11px] text-[#6B7280] font-mono">View messages stored in SQLite backend</p>
                </div>
              </div>

              <span className="text-xs font-mono text-[#141619] font-bold group-hover:translate-x-1 transition-transform">Open &rarr;</span>
            </div>

          </div>

          {/* Right Column: Live Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white/95 border border-[#DDD7CD] p-6 sm:p-8 backdrop-blur-xl shadow-lg space-y-6">
              
              <div className="flex items-center justify-between border-b border-[#EFECE6] pb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#141619]">Send a Direct Message</h3>
                  <p className="text-xs text-[#6B7280] font-mono mt-0.5">Persisted immediately into portfolio database</p>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD]">
                  SQLite Connected
                </span>
              </div>

              {/* Feedback Alerts */}
              {successMsg && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-bold">Message Delivered!</div>
                    <div className="text-xs text-emerald-700 mt-0.5">{successMsg}</div>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  <div>
                    <div className="font-bold">Submission Error</div>
                    <div className="text-xs text-red-700 mt-0.5">{errorMsg}</div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-[#383D47]">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe / Tech Recruiter"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] focus:bg-white focus:border-[#141619] focus:ring-1 focus:ring-[#141619] text-[#141619] placeholder-[#8E887B] text-xs sm:text-sm transition-all outline-none"
                    />
                  </div>

                  {/* Email input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-[#383D47]">Your Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] focus:bg-white focus:border-[#141619] focus:ring-1 focus:ring-[#141619] text-[#141619] placeholder-[#8E887B] text-xs sm:text-sm transition-all outline-none"
                    />
                  </div>

                </div>

                {/* Subject input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-[#383D47]">Subject / Role Opportunity</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Software Engineer / Spring Boot Backend Role"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] focus:bg-white focus:border-[#141619] focus:ring-1 focus:ring-[#141619] text-[#141619] placeholder-[#8E887B] text-xs sm:text-sm transition-all outline-none"
                  />
                </div>

                {/* Message input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-[#383D47]">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project, team requirements, or interview request..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] focus:bg-white focus:border-[#141619] focus:ring-1 focus:ring-[#141619] text-[#141619] placeholder-[#8E887B] text-xs sm:text-sm transition-all resize-none outline-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(20,22,25,0.18)] transition-all ${
                    loading 
                      ? 'bg-[#DDD7CD] text-[#6B7280] cursor-not-allowed'
                      : 'bg-[#141619] hover:bg-[#282B32] text-[#F7F5F0] hover:scale-[1.01] active:scale-[0.99]'
                  }`}
                >
                  {loading ? (
                    <span>Submitting to Database...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#DDD7CD]" />
                      <span>Send Message to Somnath</span>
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
