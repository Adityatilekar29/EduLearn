import React, { useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../Auth/AuthUser';

// कोणत्याही role (admin / instructor / student) साठी चालतो
export default function ChangePassword() {
  const { http } = AuthUser();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('all fields required');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('New password किमान 6 अक्षरांचा पाहिजे');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New password आणि Confirm password सारखे नाहीत');
      return;
    }

    try {
      await http.put('/auth/change-password', { currentPassword, newPassword });

      toast.success('Password बदलला');

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
    >
      <h2 className="text-base font-bold text-slate-900 uppercase">Change Password</h2>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700">Current Password</label>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Min 6 characters"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
        >
          Change Password
        </button>
      </div>
    </form>
  );
}