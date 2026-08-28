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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl h-[620px] bg-white border border-[#DDD7CD] rounded-2xl shadow-2xl flex flex-col overflow-hidden font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F7F5F0] border-b border-[#DDD7CD]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#141619]">Database Message Hub</h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD]">
                  SQLite Persistence ({messages.length})
                </span>
              </div>
              <p className="text-xs text-[#6B7280] font-mono">Live queries to `contacts` table</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchMessages}
              className="p-2 rounded-lg bg-white border border-[#DDD7CD] text-[#141619] hover:bg-[#F2EFE9] transition-colors shadow-xs"
              title="Refresh Messages"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white border border-[#DDD7CD] text-[#6B7280] hover:text-[#141619] hover:bg-[#F2EFE9] transition-colors shadow-xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body: Split view */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left: Messages List */}
          <div className="w-full md:w-5/12 border-r border-[#DDD7CD] overflow-y-auto p-4 space-y-2.5 bg-[#F7F5F0]/70">
            {loading && messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-[#6B7280] font-mono text-xs gap-2">
                <RefreshCw className="w-5 h-5 animate-spin text-[#141619]" />
                <span>Reading SQLite database...</span>
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-[#6B7280] font-mono text-xs gap-2 text-center p-4">
                <Inbox className="w-8 h-8 text-[#8E887B]" />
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
                        ? 'bg-white border-[#141619] shadow-sm ring-1 ring-[#141619]'
                        : 'bg-white/80 border-[#DDD7CD] hover:border-[#141619] shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-[#141619] truncate">{msg.name}</span>
                      <button
                        onClick={(e) => handleDelete(msg.id, e)}
                        className="text-[#8E887B] hover:text-red-600 p-1 transition-colors"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] font-mono text-[#4D515A] font-semibold truncate mb-1">
                      {msg.subject || 'Inquiry'}
                    </div>

                    <p className="text-xs text-[#6B7280] line-clamp-2 leading-snug">
                      {msg.message}
                    </p>

                    <div className="text-[10px] font-mono text-[#8E887B] mt-2 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(msg.created_at || Date.now()).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right: Message Details */}
          <div className="w-full md:w-7/12 p-6 overflow-y-auto bg-white flex flex-col justify-between">
            {selectedMessage ? (
              <div className="space-y-6">
                
                <div className="border-b border-[#EFECE6] pb-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD]">
                      Message ID: #{selectedMessage.id}
                    </span>
                    <span className="text-xs font-mono text-[#6B7280]">
                      {new Date(selectedMessage.created_at || Date.now()).toLocaleString()}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#141619]">
                    {selectedMessage.subject || 'General Inquiry'}
                  </h3>

                  <div className="space-y-1 font-mono text-xs text-[#4D515A]">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#141619]" />
                      <span>Sender: <strong className="text-[#141619]">{selectedMessage.name}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Email: <a href={`mailto:${selectedMessage.email}`} className="text-[#141619] hover:underline font-semibold">{selectedMessage.email}</a></span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#6B7280] uppercase tracking-wider font-bold">Message Content</span>
                  <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] text-[#383D47] text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans">
                    {selectedMessage.message}
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject || 'Portfolio Inquiry')}`}
                    className="px-5 py-2 rounded-xl bg-[#141619] hover:bg-[#282B32] text-[#F7F5F0] font-mono font-bold text-xs flex items-center gap-2 transition-colors shadow-xs"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#DDD7CD]" />
                    <span>Reply via Email</span>
                  </a>
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-[#8E887B] text-xs font-mono gap-2 text-center">
                <MessageSquare className="w-10 h-10 text-[#DDD7CD]" />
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
