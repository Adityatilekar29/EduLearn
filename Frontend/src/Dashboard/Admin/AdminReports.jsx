import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

export default function AdminReports() {
  const { http } = AuthUser();

  // एकूण आकडे (students, instructors, courses, enrollments)
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalInstructors: 0,
    totalCourses: 0,
    totalEnrollments: 0,
  });

  const [courses, setCourses] = useState([]);

  // 1. Dashboard चे आकडे आणणे
  const getStats = async () => {
    try {
      const res = await http.get('/admin/dashboard');
      setStats(res.data.stats);
    } catch (error) {
      toast.error('Stats load झाले नाहीत');
    }
  };

  // 2. Courses आणणे (status आणि category मोजायला)
  const getCourses = async () => {
    try {
      const res = await http.get('/courses/getall');
      setCourses(res.data.courses);
    } catch (error) {
      console.log('courses load झाले नाहीत', error);
    }
  };

  useEffect(() => {
    getStats();
    getCourses();
  }, []);

  // status प्रमाणे courses मोजणे
  const countByStatus = (status) =>
    courses.filter((course) => course.status === status).length;

  // category प्रमाणे courses मोजणे
  const categoryCount = {};
  courses.forEach((course) => {
    const name = course.category?.name || 'No Category';
    categoryCount[name] = (categoryCount[name] || 0) + 1;
  });

  // सर्वात जास्त courses असलेल्या categories वर
  const topCategories = Object.entries(categoryCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxCount = topCategories.length > 0 ? topCategories[0][1] : 1;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Platform Reports</h1>
        <p className="text-xs text-slate-500 mt-1">
          Users, courses and enrollments summary
        </p>
      </div>

      {/* वरचे 4 आकडे */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Students</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{stats.totalStudents}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Instructors</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{stats.totalInstructors}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Courses</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{stats.totalCourses}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Enrollments</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{stats.totalEnrollments}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Courses status */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 uppercase">Courses by Status</h2>
          <div className="divide-y divide-slate-100 text-sm">
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-600">Approved</span>
              <span className="font-bold text-emerald-600">{countByStatus('approved')}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-600">Pending</span>
              <span className="font-bold text-amber-600">{countByStatus('pending')}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-600">Rejected</span>
              <span className="font-bold text-rose-600">{countByStatus('rejected')}</span>
            </div>
          </div>
        </div>

        {/* Top categories */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 uppercase">Top Categories (by courses)</h2>

          {topCategories.length === 0 && (
            <p className="text-xs text-slate-500">No data yet</p>
          )}

          {topCategories.map(([name, count]) => (
            <div key={name} className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span>{name}</span>
                <span className="text-blue-600">{count} courses</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full"
                  style={{ width: `${(count / maxCount) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}