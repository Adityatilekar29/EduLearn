import React, { useEffect, useState } from 'react';
import { Search, Users } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function InstructorStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { http } = AuthUser();

  // Fetch instructor's enrolled students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await http.get('/enrollment/instructor/students');

      setStudents(res.data.enrollments || []);
    } catch (error) {
      console.log(error.response?.data || error.message);

      setError(
        error.response?.data?.message ||
        'Students fetch karta ale nahi.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Search by student name or email
  const filteredStudents = students.filter((item) => {
    const name = item.student?.name || '';
    const email = item.student?.email || '';

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Enrolled Students
        </h1>

        <p className="text-xs text-slate-500 mt-1">
          View and monitor students taking your courses
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">

        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students by name or email..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <span className="text-xs font-semibold text-slate-500">
          Total: {
            new Set(
              students
                .filter((item) => item.student)
                .map((item) => item.student._id)
            ).size
          } Students
        </span>
      </div>

      {/* Students Table */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-5 py-3.5">Student</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Enrolled Courses</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading ? (
                <tr>
                  <td colSpan="4" className="px-5 py-10 text-center text-slate-500">
                    Loading students...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="4" className="px-5 py-10 text-center text-red-500">
                    {error}
                  </td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-5 py-10 text-center text-slate-500">
                    <Users className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    No enrolled students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((item) => {
                  const student = item.student;
                  const course = item.course;

                  if (!student || !course) {
                    return null;
                  }

                  const name = student.name || 'Unknown Student';

                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                            {name.charAt(0).toUpperCase()}
                          </div>

                          <div className="font-bold text-slate-900">
                            {name}
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-xs font-medium text-slate-600">
                        {student.email || 'No email'}
                      </td>

                      <td className="px-5 py-4 text-xs font-semibold text-slate-800">
                        {course.title || 'Untitled Course'}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${item.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : item.status === 'completed'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-red-50 text-red-700'
                            }`}
                        >
                          {item.status
                            ? item.status.charAt(0).toUpperCase() +
                            item.status.slice(1)
                            : 'Unknown'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}

            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}