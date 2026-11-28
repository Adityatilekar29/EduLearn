import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

export default function AdminProfile() {
  const { http } = AuthUser();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [joined, setJoined] = useState('');

  // 1. Profile ची माहिती आणणे
  const getProfile = async () => {
    try {
      const res = await http.get('/auth/getme');
      const user = res.data.user;

      setName(user.name);
      setEmail(user.email);
      setRole(user.role);
      setBio(user.bio || '');
      setJoined(user.createdAt);
    } catch (error) {
      toast.error('Profile load not yet');
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  // 2. Profile save करणे
  const handleSave = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Name required');
      return;
    }

    try {
      const res = await http.put('/auth/update-profile', { name, bio });

      // localStorage मधलं नाव पण बदलणे
      const oldUser = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem(
        'user',
        JSON.stringify({ ...oldUser, name: res.data.user.name })
      );

      toast.success('Profile updated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Administrator Profile</h1>
        <p className="text-xs text-slate-500 mt-1">Update your name and bio</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* डावीकडे: summary */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-700 to-indigo-700 text-white font-extrabold text-3xl flex items-center justify-center mx-auto">
            {name ? name.charAt(0).toUpperCase() : '?'}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{name}</h2>
            <p className="text-xs text-blue-600 font-semibold capitalize">{role}</p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2 text-left text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Email:</span>
              <span className="font-bold">{email}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Joined:</span>
              <span className="font-bold">
                {joined ? new Date(joined).toLocaleDateString() : '-'}
              </span>
            </div>
          </div>
        </div>

        {/* उजवीकडे: form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900 uppercase">Details</h2>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Email (not change yet)</label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Bio</label>
            <textarea
              rows="3"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="enter"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}