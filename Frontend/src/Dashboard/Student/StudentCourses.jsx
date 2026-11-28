import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, BookOpen } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function StudentCourses() {
  const { http } = AuthUser();

  const [enrollments, setEnrollments] = useState([]);

  // course id -> course ची पूर्ण माहिती (category, instructor सह)
  const [courseMap, setCourseMap] = useState({});

  // course id -> progress %
  const [progressMap, setProgressMap] = useState({});

  const [loading, setLoading] = useState(true);

  // 1. माझे enrollments
  const getEnrollments = async () => {
    try {
      const res = await http.get('/enrollment/get');
      setEnrollments(res.data.enrollments || []);
    } catch (error) {
      console.log('Enrollment error:', error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  // 2. Courses ची माहिती (category आणि instructor चं नाव इथे मिळतं)
  const getCourseDetails = async () => {
    try {
      const res = await http.get('/courses/public');

      const map = {};
      (res.data.courses || []).forEach((course) => {
        map[course._id] = course;
      });

      setCourseMap(map);
    } catch (error) {
      console.log(error);
    }
  };

  // 3. प्रत्येक course चा progress %
  const getProgress = async () => {
    try {
      const res = await http.get('/progress/my-progress');

      const map = {};
      (res.data.courseProgress || []).forEach((item) => {
        map[item.course._id] = item.percentage;
      });

      setProgressMap(map);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEnrollments();
    getCourseDetails();
    getProgress();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            My Courses
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Access and continue your enrolled courses
          </p>
        </div>
        <Link
          to="/student/browse-courses"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <BookOpen className="w-4 h-4" />
          <span>Browse More Courses</span>
        </Link>
      </div>

      {loading && <p className="text-sm text-slate-500">Loading...</p>}

      {!loading && enrollments.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No enrolled courses yet</h3>
          <p className="text-xs text-slate-500 mt-2">
            Browse courses and enroll to start learning.
          </p>
        </div>
      )}

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {enrollments.map((data) => {
          // course delete झाला असेल तर हा enrollment सोडून द्यायचा
          if (!data.course) return null;

          const courseId = data.course._id;
          const full = courseMap[courseId];
          const percent = progressMap[courseId] || 0;

          return (
            <div
              key={data._id}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">
                    {full?.category?.name || 'Course'}
                  </span>
                  <span className="text-xs font-bold text-blue-600">{percent}%</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {data.course.title}
                </h3>

                <p className="text-xs text-slate-500 font-medium">
                  Instructor: {full?.instructor?.name || '-'}
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <Link
                  to={`/student/learn/${courseId}`}
                  className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Continue Learning</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}