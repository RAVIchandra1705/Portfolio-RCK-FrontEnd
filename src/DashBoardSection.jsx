import React, { useState, useEffect } from 'react';

export default function AdminDashboard({ setActivePage }) {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem('rck_admin_token');

  // Redirect back to login if no JWT token exists
  useEffect(() => {
    if (!token) {
      setActivePage('admin_login');
      return;
    }
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401 || res.status === 403) {
        handleLogout(); // Token expired or invalid
        return;
      }

      const data = await res.json();
      setContacts(data);
      if (data.length > 0 && !selectedContact) {
        setSelectedContact(data[0]);
      }
    } catch (err) {
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('rck_admin_token');
    setActivePage('admin_login');
  };

  // Dynamic Metric Counts
  const totalCount = contacts.length;
  const newCount = contacts.filter((c) => c.status === 'NEW').length;
  const readCount = contacts.filter((c) => c.status === 'READ').length;
  const repliedCount = contacts.filter((c) => c.status === 'REPLIED').length;

  // Format MySQL LocalDateTime cleanly
  const formatShortDate = (isoString) => {
    if (!isoString) return 'Just now';
    return new Date(isoString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatFullDate = (isoString) => {
    if (!isoString) return 'Just now';
    return new Date(isoString).toLocaleString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'
    });
  };

  // Filter Engine
  const filteredContacts = contacts.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'All' || c.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Update Status in MySQL
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/api/contact/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setContacts((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
        );
        if (selectedContact && selectedContact.id === id) {
          setSelectedContact((prev) => ({ ...prev, status: newStatus }));
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  // Delete Message in MySQL
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/contact/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const updated = contacts.filter((item) => item.id !== id);
        setContacts(updated);
        if (selectedContact && selectedContact.id === id) {
          setSelectedContact(updated[0] || null);
        }
      }
    } catch (err) {
      console.error('Failed to delete message:', err);
    }
  };

  return (
    <main className="w-full max-w-[95%] xl:max-w-[90%] mx-auto px-2 pt-28 pb-24  flex flex-col gap-6">
      
      {/* TOP ADMIN BAR WITH LOGOUT */}
      <div className="flex items-center justify-between bg-[#060b13] border border-gray-800/80 rounded-2xl px-6 py-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <div>
            <h1 className="text-base font-black text-white tracking-wide">Admin Control Center</h1>
            <p className="text-[11px] text-gray-500">Authenticated via JWT • Live MySQL Sync</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 text-xs font-bold rounded-xl transition flex items-center gap-2"
        >
          <i className="fa-solid fa-right-from-bracket"></i> Logout
        </button>
      </div>

      {/* ================= 1. METRICS OVERVIEW CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#060b13] border border-gray-800/80 rounded-2xl p-5 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xl">
              <i className="fa-regular fa-envelope"></i>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Total Contacts</p>
              <h3 className="text-2xl font-black text-white">{totalCount}</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">All time messages</p>
            </div>
          </div>
          <svg className="w-16 h-8 text-blue-500/60" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M0 30 Q 25 38, 50 20 T 100 10" />
          </svg>
        </div>

        <div className="bg-[#060b13] border border-gray-800/80 rounded-2xl p-5 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-xl">
              <i className="fa-regular fa-paper-plane"></i>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">New</p>
              <h3 className="text-2xl font-black text-white">{newCount}</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Awaiting response</p>
            </div>
          </div>
          <svg className="w-16 h-8 text-emerald-500/60" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M0 25 Q 30 5, 60 30 T 100 15" />
          </svg>
        </div>

        <div className="bg-[#060b13] border border-gray-800/80 rounded-2xl p-5 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-xl">
              <i className="fa-regular fa-eye"></i>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Read</p>
              <h3 className="text-2xl font-black text-white">{readCount}</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Marked as read</p>
            </div>
          </div>
          <svg className="w-16 h-8 text-amber-500/60" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M0 35 Q 20 15, 50 25 T 100 20" />
          </svg>
        </div>

        <div className="bg-[#060b13] border border-gray-800/80 rounded-2xl p-5 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-xl">
              <i className="fa-regular fa-circle-check"></i>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Replied</p>
              <h3 className="text-2xl font-black text-white">{repliedCount}</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">You replied</p>
            </div>
          </div>
          <svg className="w-16 h-8 text-purple-500/60" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M0 20 Q 30 35, 70 10 T 100 25" />
          </svg>
        </div>
      </div>

      {/* ================= 2. MAIN WORKSPACE GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT PANEL: CONTACTS TABLE LIST (8 COLS) */}
        <div className="lg:col-span-8 bg-[#060b13] border border-gray-800/80 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-white">All Contacts</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <i className="fa-solid fa-magnifying-glass absolute left-3 top-3 text-gray-500 text-xs"></i>
                <input
                  type="text"
                  placeholder="Search by name, email or subject..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-[#0b111e]/80 border border-gray-800 focus:border-emerald-500/40 rounded-xl text-xs text-gray-200 placeholder-gray-500 focus:outline-none w-52 sm:w-64 transition"
                />
              </div>

              <div className="flex items-center gap-1 text-xs text-gray-400">
                <span>Filter:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#0b111e]/80 border border-gray-800 text-gray-200 text-xs rounded-xl px-2.5 py-2 focus:outline-none cursor-pointer"
                >
                  <option value="All">All Status</option>
                  <option value="NEW">New</option>
                  <option value="READ">Read</option>
                  <option value="REPLIED">Replied</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <p className="text-center text-gray-500 text-xs py-10">Loading messages from database...</p>
            ) : filteredContacts.length === 0 ? (
              <p className="text-center text-gray-500 text-xs py-10">No contact messages found.</p>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-gray-500 border-b border-gray-800/80 pb-2">
                    <th className="py-3 px-2 font-semibold">#</th>
                    <th className="py-3 px-2 font-semibold">Name</th>
                    <th className="py-3 px-2 font-semibold">Email</th>
                    <th className="py-3 px-2 font-semibold">Subject</th>
                    <th className="py-3 px-2 font-semibold">Status</th>
                    <th className="py-3 px-2 font-semibold">Date ↓</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/40">
                  {filteredContacts.map((contact, index) => {
                    const isSelected = selectedContact?.id === contact.id;
                    return (
                      <tr
                        key={contact.id}
                        onClick={() => setSelectedContact(contact)}
                        className={`cursor-pointer transition-colors duration-150 hover:bg-emerald-500/[0.03] ${
                          isSelected ? 'bg-emerald-500/[0.06] border-l-2 border-emerald-500' : ''
                        }`}
                      >
                        <td className="py-3.5 px-2 text-gray-500">{index + 1}</td>
                        <td className="py-3.5 px-2 font-bold text-gray-200">{contact.name}</td>
                        <td className="py-3.5 px-2 text-gray-400">{contact.email}</td>
                        <td className="py-3.5 px-2 text-gray-300">{contact.subject}</td>
                        <td className="py-3.5 px-2">
                          {contact.status === 'NEW' && (
                            <span className="px-2 py-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                              NEW
                            </span>
                          )}
                          {contact.status === 'READ' && (
                            <span className="px-2 py-0.5 text-[10px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-md">
                              READ
                            </span>
                          )}
                          {contact.status === 'REPLIED' && (
                            <span className="px-2 py-0.5 text-[10px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-md">
                              REPLIED
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-2 text-gray-400">{formatShortDate(contact.createdAt)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: SELECTED CONTACT DETAILS & MESSAGE VIEW (4 COLS) */}
       
        <div className="lg:col-span-4 bg-[#060b13] border border-gray-800/80 rounded-2xl p-5 shadow-xl flex flex-col justify-between gap-4">
          {selectedContact ? (
            <>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800/60 pb-2.5">
                  <h3 className="text-base font-bold text-white">Contact Details</h3>
                  <button
                    onClick={() => setSelectedContact(null)}
                    className="text-gray-500 hover:text-white transition"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>

                {/* Compact 2-Column Metadata Grid so it takes half the vertical height */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-start gap-2">
                    <i className="fa-regular fa-user text-gray-500 mt-0.5"></i>
                    <div className="min-w-0">
                      <p className="text-gray-500 text-[10px]">Name</p>
                      <p className="font-bold text-gray-200 truncate">{selectedContact.name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <i className="fa-regular fa-eye text-gray-500 mt-0.5"></i>
                    <div>
                      <p className="text-gray-500 text-[10px]">Status</p>
                      <span className="inline-block px-2 py-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                        {selectedContact.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 col-span-2">
                    <i className="fa-regular fa-envelope text-gray-500 mt-0.5"></i>
                    <div className="min-w-0">
                      <p className="text-gray-500 text-[10px]">Email</p>
                      <a href={`mailto:${selectedContact.email}`} className="font-medium text-emerald-400 hover:underline truncate block">
                        {selectedContact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <i className="fa-regular fa-bookmark text-gray-500 mt-0.5"></i>
                    <div className="min-w-0">
                      <p className="text-gray-500 text-[10px]">Subject</p>
                      <p className="font-semibold text-gray-200 truncate">{selectedContact.subject}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <i className="fa-regular fa-calendar text-gray-500 mt-0.5"></i>
                    <div className="min-w-0">
                      <p className="text-gray-500 text-[10px]">Date</p>
                      <p className="text-gray-300 truncate">{formatFullDate(selectedContact.createdAt)}</p>
                    </div>
                  </div>
                </div>

                {/* Fixed-Height Scrollable Message Box */}
                <div className="space-y-1.5 pt-1">
                  <p className="text-xs font-bold text-gray-300">Message</p>
                  <div className="p-3 bg-[#0b111e]/80 border border-gray-800/80 rounded-xl text-xs text-gray-300 font-medium leading-relaxed whitespace-pre-line h-24 overflow-y-auto">
                    {selectedContact.message}
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-gray-800/60">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleUpdateStatus(selectedContact.id, 'READ')}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 text-xs font-bold rounded-xl transition"
                  >
                    <i className="fa-regular fa-eye text-xs"></i>
                    Mark as Read
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedContact.id, 'REPLIED')}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-400 text-xs font-bold rounded-xl transition"
                  >
                    <i className="fa-solid fa-check text-xs"></i>
                    Mark as Replied
                  </button>
                </div>
                
                <button
                  onClick={() => handleDelete(selectedContact.id)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 text-xs font-bold rounded-xl transition"
                >
                  <i className="fa-regular fa-trash-can text-xs"></i>
                  Delete
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-12 text-gray-500 space-y-2">
              <i className="fa-regular fa-folder-open text-3xl"></i>
              <p className="text-xs font-medium">Select a contact from the list to view details.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}