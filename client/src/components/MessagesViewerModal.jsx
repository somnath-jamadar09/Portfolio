import React, { useState, useEffect } from 'react';
import { 
  X, 
  Database, 
  MessageSquare, 
  Trash2, 
  Mail, 
  Clock, 
  RefreshCw, 
  Inbox, 
  User 
} from 'lucide-react';
import { api } from '../services/api';

const MessagesViewerModal = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await api.getMessages();
      setMessages(data);
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMessages();
    }
  }, [isOpen]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    try {
      await api.deleteMessage(id);
      setMessages(prev => prev.filter(m => m.id !== id));
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage(null);
      }
    } catch (err) {
      console.error('Failed to delete message:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-4 bg-[#05080ee6] backdrop-blur-md">
      <div className="relative w-full max-w-4xl h-[88vh] max-h-[620px] bg-[#080d15] border border-[#1b283a] rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0c131e] border-b border-[#1b283a]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/6 text-white/60 border border-white/8">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Database Message Hub</h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  SQLite Persistence ({messages.length})
                </span>
              </div>
              <p className="text-xs text-white/30 font-mono">Live queries to `contacts` table</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchMessages}
              className="p-2 rounded-lg bg-white/6 border border-white/8 text-white/60 hover:text-white hover:bg-white/12 transition-colors shadow-xs"
              title="Refresh Messages"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/6 border border-white/8 text-white/50 hover:text-white hover:bg-white/12 transition-colors shadow-xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body: Split view */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left: Messages List */}
          <div className={`w-full md:w-5/12 border-r border-white/8 overflow-y-auto p-4 space-y-2.5 bg-[#0D0D0D]/50 ${selectedMessage ? 'hidden md:block' : 'block'}`}>
            {loading && messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-white/35 font-mono text-xs gap-2">
                <RefreshCw className="w-5 h-5 animate-spin text-white/50" />
                <span>Reading SQLite database...</span>
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-white/30 font-mono text-xs gap-2 text-center p-4">
                <Inbox className="w-8 h-8 text-white/20" />
                <span>No messages submitted yet. Send one from the Contact Form!</span>
              </div>
            ) : (
              messages.map((msg) => {
                const isSelected = selectedMessage?.id === msg.id;
                return (
                  <div
                    key={msg.id}
                    onClick={() => setSelectedMessage(msg)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-white/10 border-white/25 shadow-sm ring-1 ring-white/15'
                        : 'bg-white/[0.04] border-white/8 hover:border-white/18 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-white/80 truncate">{msg.name}</span>
                      <button
                        onClick={(e) => handleDelete(msg.id, e)}
                        className="text-white/25 hover:text-red-400 p-1 transition-colors"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] font-mono text-white/50 font-semibold truncate mb-1">
                      {msg.subject || 'Inquiry'}
                    </div>

                    <p className="text-xs text-white/35 line-clamp-2 leading-snug">
                      {msg.message}
                    </p>

                    <div className="text-[10px] font-mono text-white/25 mt-2 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(msg.created_at || Date.now()).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right: Message Details */}
          <div className={`w-full md:w-7/12 p-5 sm:p-6 overflow-y-auto bg-[#0F0F0F] flex flex-col justify-between ${selectedMessage ? 'flex' : 'hidden md:flex'}`}>
            {selectedMessage ? (
              <div className="space-y-6">
                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  className="md:hidden inline-flex items-center gap-1.5 text-xs font-mono text-[#5cc8ff] mb-2"
                >
                  ← Back to messages
                </button>
                
                <div className="border-b border-white/8 pb-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-white/6 text-white/45 border border-white/8">
                      Message ID: #{selectedMessage.id}
                    </span>
                    <span className="text-xs font-mono text-white/30">
                      {new Date(selectedMessage.created_at || Date.now()).toLocaleString()}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {selectedMessage.subject || 'General Inquiry'}
                  </h3>

                  <div className="space-y-1 font-mono text-xs text-white/45">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-white/35" />
                      <span>Sender: <strong className="text-white/70">{selectedMessage.name}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Email: <a href={`mailto:${selectedMessage.email}`} className="text-white/70 hover:text-white hover:underline font-semibold">{selectedMessage.email}</a></span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-white/30 uppercase tracking-wider font-bold">Message Content</span>
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8 text-white/55 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans">
                    {selectedMessage.message}
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject || 'Portfolio Inquiry')}`}
                    className="px-5 py-2 rounded-xl bg-white hover:bg-white/90 text-[#0A0A0A] font-mono font-bold text-xs flex items-center gap-2 transition-colors shadow-xs"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Reply via Email</span>
                  </a>
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-white/25 text-xs font-mono gap-2 text-center">
                <MessageSquare className="w-10 h-10 text-white/15" />
                <span>Select a message from the list to view full details</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default MessagesViewerModal;
