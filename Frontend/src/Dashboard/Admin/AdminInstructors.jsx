import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

export default function AdminInstructors() {
  const { http } = AuthUser();

  const [instructors, setInstructors] = useState([]);
  const [courses, setCourses] = useState([]);

  // 1. Instructors आणणे (सगळे users मधून फक्त instructor)
  const getInstructors = async () => {
    try {
      const res = await http.get('/admin/users');

      const onlyInstructors = res.data.users.filter(
        (user) => user.role === 'instructor'
      );

      setInstructors(onlyInstructors);
    } catch (error) {
      toast.error('Instructors load झाले नाहीत');
    }
  };

  // 2. Courses आणणे (प्रत्येक instructor चे किती courses ते मोजायला)
  const getCourses = async () => {
    try {
      const res = await http.get('/courses/getall');
      setCourses(res.data.courses);
    } catch (error) {
      console.log('courses load झाले नाहीत', error);
    }
  };

  useEffect(() => {
    getInstructors();
    getCourses();
  }, []);

  // एका instructor चे courses मोजणे
  const countCourses = (instructorId) => {
    return courses.filter(
      (course) => course.instructor?._id === instructorId
    ).length;
  };

  // 3. Block / Unblock
  const handleBlock = async (instructor) => {
    const newStatus = instructor.status === 'active' ? 'blocked' : 'active';

    try {
      await http.put(`/admin/users/${instructor._id}/status`, { status: newStatus });
      toast.success(`Instructor ${newStatus}`);
      getInstructors();
    } catch (error) {
      toast.error('Error');
    }
  };

  // 4. Delete
  const handleDelete = async (instructor) => {
    if (!window.confirm('Delete this instructor?')) return;

    try {
      await http.delete(`/admin/users/${instructor._id}`);
      toast.success('Instructor deleted');
      getInstructors();
    } catch (error) {
      toast.error('Error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">All Instructors</h1>
        <span className="text-xs font-semibold text-slate-500">
          {instructors.length} Total Instructors
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 uppercase">
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Courses</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {instructors.length === 0 && (
              <tr>
                <td colSpan="5" className="px-5 py-6 text-center text-slate-500">
                  No instructors found
                </td>
              </tr>
            )}

            {instructors.map((instructor) => (
              <tr key={instructor._id}>
                <td className="px-5 py-3 font-bold">{instructor.name}</td>
                <td className="px-5 py-3">{instructor.email}</td>
                <td className="px-5 py-3">{countCourses(instructor._id)} Courses</td>
                <td className="px-5 py-3 capitalize">{instructor.status}</td>
                <td className="px-5 py-3 text-right">
                  <button
                    onClick={() => handleBlock(instructor)}
                    className="mr-2 px-3 py-1 border border-slate-200 rounded-lg text-xs"
                  >
                    {instructor.status === 'active' ? 'Block' : 'Unblock'}
                  </button>
                  <button
                    onClick={() => handleDelete(instructor)}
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