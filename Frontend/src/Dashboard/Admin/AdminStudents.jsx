import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

export default function AdminStudents() {
  const { http } = AuthUser();

  // फक्त students
  const [students, setStudents] = useState([]);

  // 1. सगळे users आणून त्यातले students वेगळे करणे
  const getStudents = async () => {
    try {
      const res = await http.get('/admin/users');

      const onlyStudents = res.data.users.filter(
        (user) => user.role === 'student'
      );

      setStudents(onlyStudents);
    } catch (error) {
      toast.error('Students load not yet');
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  // 2. Block / Unblock
  const handleBlock = async (student) => {
    const newStatus = student.status === 'active' ? 'blocked' : 'active';

    try {
      await http.put(`/admin/users/${student._id}/status`, { status: newStatus });
      toast.success(`Student ${newStatus}`);
      getStudents();
    } catch (error) {
      toast.error('Error');
    }
  };

  // 3. Delete
  const handleDelete = async (student) => {
    if (!window.confirm('Delete this student?')) return;

    try {
      await http.delete(`/admin/users/${student._id}`);
      toast.success('Student deleted');
      getStudents();
    } catch (error) {
      toast.error('Error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">All Students</h1>
        <span className="text-xs font-semibold text-slate-500">
          {students.length} Total Students
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 uppercase">
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Joined</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.length === 0 && (
              <tr>
                <td colSpan="5" className="px-5 py-6 text-center text-slate-500">
                  No students found
                </td>
              </tr>
            )}

            {students.map((student) => (
              <tr key={student._id}>
                <td className="px-5 py-3 font-bold">{student.name}</td>
                <td className="px-5 py-3">{student.email}</td>
                <td className="px-5 py-3 capitalize">{student.status}</td>
                <td className="px-5 py-3">
                  {new Date(student.createdAt).toLocaleDateString()}
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    onClick={() => handleBlock(student)}
                    className="mr-2 px-3 py-1 border border-slate-200 rounded-lg text-xs"
                  >
                    {student.status === 'active' ? 'Block' : 'Unblock'}
                  </button>
                  <button
                    onClick={() => handleDelete(student)}
                    className="px-3 py-1 border border-rose-200 text-rose-600 rounded-lg text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}