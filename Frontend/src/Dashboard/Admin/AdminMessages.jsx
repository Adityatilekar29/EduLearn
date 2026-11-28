import React, { useEffect, useState } from 'react';
import { Mail, Trash2, Search, MessageSquare, Calendar, User } from 'lucide-react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

const AdminMessages = () => {
  const { http } = AuthUser();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // 1. सगळे Contact Messages आणणे
  const getMessages = async () => {
    try {
      const res = await http.get('/contact/all');
      setMessages(res.data.messages || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Messages load झाले नाहीत');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMessages();
  }, []);

  // 2. Message Delete करणे
  const handleDelete = async (id) => {
    if (!window.confirm('हा मेसेज कायमचा delete करायचा का?')) return;

    try {
      const res = await http.delete(`/contact/delete/${id}`);
      toast.success(res.data.message || 'Message deleted');
      setMessages(messages.filter((msg) => msg._id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete करताना error आला');
    }
  };

  // 3. Search Filter (Name, Email किंवा Subject ने शोधणे)
  const filteredMessages = messages.filter((msg) => {
    const q = search.toLowerCase();
    return (
      msg.name?.toLowerCase().includes(q) ||
      msg.email?.toLowerCase().includes(q) ||
      msg.subject?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Contact Messages</h1>
          <p className="text-xs text-slate-500 mt-1">
            Total Inquiries: <span className="font-bold text-slate-800">{messages.length}</span>
          </p>
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, subject..."
            className="w-full pl-10 pr-4 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      {/* Messages List */}
      {loading ? (
        <div className="bg-white p-10 rounded-2xl border border-slate-100 text-center text-sm text-slate-500">
          Loading messages...
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center space-y-2">
          <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-600">No messages found</p>
          <p className="text-xs text-slate-400">युजर्सनी पाठवलेले मेसेजेस इथे दिसतील.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredMessages.map((msg) => (
            <div
              key={msg._id}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Top Row: Subject Badge & Delete Button */}
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-50 text-blue-700">
                    {msg.subject || 'General Inquiry'}
                  </span>

                  <button
                    onClick={() => handleDelete(msg._id)}
                    title="Delete Message"
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* User Info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <User className="w-4 h-4 text-slate-400" />
                    <span>{msg.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <a href={`mailto:${msg.email}`} className="hover:text-blue-600 hover:underline">
                      {msg.email}
                    </a>
                  </div>
                </div>

                {/* Message Body */}
                <div className="p-3.5 bg-slate-50 rounded-xl text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                  {msg.message}
                </div>
              </div>

              {/* Footer Date */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {msg.createdAt
                      ? new Date(msg.createdAt).toLocaleString('en-IN', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })
                      : 'Recent'}
                  </span>
                </div>

                <a
                  href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                  className="font-bold text-blue-600 hover:underline"
                >
                  Reply via Email →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminMessages;