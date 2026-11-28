import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

export default function AdminUsers() {
  const { http } = AuthUser();

  // सगळे users
  const [users, setUsers] = useState([]);

  // form दिसतोय का नाही
  const [showForm, setShowForm] = useState(false);

  // form मधला data
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('instructor');

  // 1. Users आणणे
  const getUsers = async () => {
    try {
      const res = await http.get('/admin/users');
      setUsers(res.data.users);
    } catch (error) {
      toast.error('Users load not yet');
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // 2. नवीन Instructor / Admin बनवणे
  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      await http.post('/admin/users', { name, email, password, role });
      toast.success('User created');

      // form रिकामा करणे
      setName('');
      setEmail('');
      setPassword('');
      setRole('instructor');
      setShowForm(false);

      getUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error');
    }
  };

  // 3. Block / Unblock
  const handleBlock = async (user) => {
    const newStatus = user.status === 'active' ? 'blocked' : 'active';

    try {
      await http.put(`/admin/users/${user._id}/status`, { status: newStatus });
      toast.success(`User ${newStatus}`);
      getUsers();
    } catch (error) {
      toast.error('Error');
    }
  };

  // 4. Delete
  const handleDelete = async (user) => {
    if (!window.confirm('Delete this user?')) return;

    try {
      await http.delete(`/admin/users/${user._id}`);
      toast.success('User deleted');
      getUsers();
    } catch (error) {
      toast.error('Error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Heading + Add button */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">User Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl"
        >
          {showForm ? 'Close' : 'Add Instructor / Admin'}
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white border border-slate-200 rounded-2xl p-5 grid gap-3 sm:grid-cols-2"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6)"
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          >
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
          <button
            type="submit"
            className="sm:col-span-2 px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl"
          >
            Create
          </button>
        </form>
      )}

      {/* Users table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 uppercase">
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user._id}>
                <td className="px-5 py-3 font-bold">{user.name}</td>
                <td className="px-5 py-3">{user.email}</td>
                <td className="px-5 py-3 capitalize">{user.role}</td>
                <td className="px-5 py-3 capitalize">{user.status}</td>
                <td className="px-5 py-3 text-right">
                  {/* Admin वर actions दाखवायचे नाहीत */}
                  {user.role !== 'admin' && (
                    <>
                      <button
                        onClick={() => handleBlock(user)}
                        className="mr-2 px-3 py-1 border border-slate-200 rounded-lg text-xs"
                      >
                        {user.status === 'active' ? 'Block' : 'Unblock'}
                      </button>
                      <button
                        onClick={() => handleDelete(user)}
                        className="px-3 py-1 border border-rose-200 text-rose-600 rounded-lg text-xs"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}