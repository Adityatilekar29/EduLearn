import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

export default function InstructorAnalytics() {
  const { http } = AuthUser();

  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [totalStudents, setTotalStudents] = useState(0);

  // 1. माझे courses
  const getCourses = async () => {
    try {
      const res = await http.get('/courses/my-courses');
      setCourses(res.data.courses || []);
    } catch (error) {
      toast.error('Courses load झाले नाहीत');
    }
  };

  // 2. माझ्या courses मधले enrollments
  const getEnrollments = async () => {
    try {
      const res = await http.get('/enrollment/instructor/students');
      setEnrollments(res.data.enrollments || []);
      setTotalStudents(res.data.totalStudents || 0);
    } catch (error) {
      toast.error('Enrollments load झाले नाहीत');
    }
  };

  useEffect(() => {
    getCourses();
    getEnrollments();
  }, []);

  // ---- आकडे मोजणे ----

  // पूर्ण केलेले enrollments
  const completed = enrollments.filter((e) => e.status === 'completed').length;

  const completionRate =
    enrollments.length > 0 ? Math.round((completed / enrollments.length) * 100) : 0;

  // शेवटचे 6 महिने: प्रत्येक महिन्यात किती enrollments
  const months = [];
  const today = new Date();

  for (let i = 5; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleString('en-US', { month: 'short' }),
      count: 0,
    });
  }

  enrollments.forEach((e) => {
    const d = new Date(e.enrolledAt);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const month = months.find((m) => m.key === key);
    if (month) month.count += 1;
  });

  const maxMonth = Math.max(...months.map((m) => m.count), 1);

  // प्रत्येक course चे किती enrollments
  const perCourse = {};
  enrollments.forEach((e) => {
    const title = e.course?.title || 'Deleted course';
    perCourse[title] = (perCourse[title] || 0) + 1;
  });

  const perCourseList = Object.entries(perCourse).sort((a, b) => b[1] - a[1]);
  const maxCourse = perCourseList.length > 0 ? perCourseList[0][1] : 1;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Performance Analytics</h1>
        <p className="text-xs text-slate-500 mt-1">
          Your courses, students and enrollment trends
        </p>
      </div>

      {/* वरचे 4 आकडे */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">My Courses</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{courses.length}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Students</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{totalStudents}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Enrollments</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{enrollments.length}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-bold text-slate-400 uppercase">Course Completion</div>
          <div className="text-2xl font-black text-slate-900 mt-2">{completionRate}%</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {completed} of {enrollments.length} completed
          </div>
        </div>
      </div>

      {/* Monthly enrollments */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase">
          Monthly Enrollments (last 6 months)
        </h2>

        <div className="h-48 flex items-end justify-between gap-3 border-b border-slate-100 pb-2">
          {months.map((m) => (
            <div key={m.key} className="flex-1 h-full flex flex-col justify-end items-center gap-2">
              <div className="text-[10px] font-bold text-slate-500">{m.count}</div>
              <div
                className="w-full bg-blue-500 rounded-t-lg"
                style={{ height: `${(m.count / maxMonth) * 80}%`, minHeight: m.count > 0 ? '6px' : '2px' }}
              ></div>
              <span className="text-xs font-semibold text-slate-600">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Students per course */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase">Enrollments per Course</h2>

        {perCourseList.length === 0 && (
          <p className="text-xs text-slate-500">No enrollments yet</p>
        )}

        {perCourseList.map(([title, count]) => (
          <div key={title} className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span>{title}</span>
              <span className="text-blue-600">{count} students</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${(count / maxCourse) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}