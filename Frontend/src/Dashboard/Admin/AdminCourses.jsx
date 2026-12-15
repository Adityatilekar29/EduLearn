import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';
import { IMG_URL } from '../../Helper/url_helper';

export default function AdminCourses() {
  const { http } = AuthUser();

  const [courses, setCourses] = useState([]);

  // 1. सगळे courses आणणे
  const getCourses = async () => {
    try {
      const res = await http.get('/courses/getall');
      setCourses(res.data.courses);
    } catch (error) {
      toast.error('Courses load not yet');
    }
  };

  useEffect(() => {
    getCourses();
  }, []);

  // 2. Approve / Reject
  const changeStatus = async (course, status) => {
    try {
      await http.put(`/courses/status/${course._id}`, { status });
      toast.success(`Course ${status}`);
      getCourses();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error');
    }
  };

  // status ला रंग देणे
  const statusColor = (status) => {
    if (status === 'approved') return 'bg-emerald-50 text-emerald-700';
    if (status === 'rejected') return 'bg-rose-50 text-rose-700';
    return 'bg-amber-50 text-amber-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">All Courses</h1>
        <span className="text-xs font-semibold text-slate-500">
          {courses.length} Total Courses
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 uppercase">
              <th className="px-5 py-3">Thumbnail</th>
              <th className="px-5 py-3">Course</th>
              <th className="px-5 py-3">Instructor</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Price</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courses.length === 0 && (
              <tr>
                <td colSpan="7" className="px-5 py-6 text-center text-slate-500">
                  No courses found
                </td>
              </tr>
            )}

            {courses.map((course) => (
              <tr key={course._id}>
                <td className="px-5 py-3">
                  {course.thumbnail ? (
                    <img
                      src={
                        course.thumbnail.startsWith("http")
                          ? course.thumbnail
                          : `${IMG_URL}/${course.thumbnail}`
                      }
                      alt={course.title}
                      className="w-16 h-10 object-cover rounded-lg border border-slate-200"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">No image</span>
                  )}
                </td>
                <td className="px-5 py-3 font-bold">{course.title}</td>
                <td className="px-5 py-3">{course.instructor?.name || '-'}</td>
                <td className="px-5 py-3">{course.category?.name || '-'}</td>
                <td className="px-5 py-3">₹{course.price}</td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${statusColor(course.status)}`}
                  >
                    {course.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  {course.status !== 'approved' && (
                    <button
                      onClick={() => changeStatus(course, 'approved')}
                      className="mr-2 px-3 py-1 border border-emerald-200 text-emerald-700 rounded-lg text-xs"
                    >
                      Approve
                    </button>
                  )}
                  {course.status !== 'rejected' && (
                    <button
                      onClick={() => changeStatus(course, 'rejected')}
                      className="px-3 py-1 border border-rose-200 text-rose-600 rounded-lg text-xs"
                    >
                      Reject
                    </button>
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