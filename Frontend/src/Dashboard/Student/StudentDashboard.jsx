import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Award,
  ArrowRight,
  PlayCircle,
  TrendingUp,
  Flame,
  Check
} from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [enrollment, setEnrollment] = useState([]);
  const [certificate, setCertificate] = useState([]);
  const [progress, setProgress] = useState([]);
  const [courseProgress, setCourseProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  const { http } = AuthUser();

  const getStudent = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      setStudent(null);
      setLoading(false);
      return;
    }

    const authHeaders = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

    try {
      const [userRes, enrollRes, certRes, progRes] = await Promise.allSettled([
        http.get('/auth/getme', authHeaders),
        http.get('/enrollment/get', authHeaders),
        http.get('/get/my-certificates', authHeaders),
        http.get('/progress/my-progress', authHeaders)
      ]);

      if (userRes.status === 'fulfilled') {
        setStudent(userRes.value.data);
      }
      if (enrollRes.status === 'fulfilled') {
        setEnrollment(enrollRes.value.data.enrollments || []);
      }
      if (certRes.status === 'fulfilled') {
        setCertificate(certRes.value.data.certificates || []);
      }
      if (progRes.status === 'fulfilled') {
        setProgress(progRes.value.data.progress || []);
        setCourseProgress(progRes.value.data.courseProgress || []);
      }
    } catch (error) {
      console.log('Dashboard Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStudent();
  }, []);

  const completeCourse = enrollment.filter(
    (item) => item.status === 'completed'
  ).length;

  const inProgressCourses = enrollment.filter(
    (item) => item.status === 'active'
  ).length;

  const notStartedCourses = Math.max(
    0,
    enrollment.length - completeCourse - inProgressCourses
  );

  // सर्व कोर्सेसचा खरा सरासरी Completion %
  const progressPercentage =
    courseProgress.length === 0
      ? 0
      : Math.round(
        courseProgress.reduce(
          (sum, item) => sum + (item.percentage || 0),
          0
        ) / courseProgress.length
      );

  // प्रत्येक courseId साठी त्याचा खरा percentage मॅप करणे
  const progressByCourseId = courseProgress.reduce((acc, item) => {
    const cId = item.course?._id || item.course;
    if (cId) acc[cId] = item.percentage || 0;
    return acc;
  }, {});

  // Recent Activity साठी अलीकडचे completed lessons किंवा enrollments
  const recentActivities = [
    ...progress
      .filter((p) => p.completed)
      .slice(0, 3)
      .map((p) => ({
        id: p._id,
        type: 'completed',
        title: `Completed lesson in ${p.course?.title || 'Course'}`,
        time: p.completedAt
          ? new Date(p.completedAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          })
          : 'Recently'
      })),
    ...enrollment.slice(0, 3).map((e) => ({
      id: e._id,
      type: 'enrolled',
      title: `Enrolled in ${e.course?.title || 'Course'}`,
      time: e.createdAt
        ? new Date(e.createdAt).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        })
        : 'Recently'
    }))
  ].slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white shadow-lg shadow-blue-500/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold text-blue-100">
            <Flame className="w-3.5 h-3.5 text-amber-300" />
            <span>Keep Your Learning Momentum Going!</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {student?.user?.name || 'Student'} 👋
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal">
            "Keep learning, keep growing!"
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/student/browse-courses"
            className="px-5 py-2.5 bg-white text-blue-600 hover:bg-blue-50 text-sm font-bold rounded-xl shadow-xs transition-colors"
          >
            Browse Courses
          </Link>
          <Link
            to="/student/courses"
            className="px-5 py-2.5 bg-blue-500/40 hover:bg-blue-500/60 border border-white/20 text-white text-sm font-bold rounded-xl transition-colors"
          >
            My Courses
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {enrollment.length}
            </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">
              Enrolled Courses
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {completeCourse}
            </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">
              Completed Courses
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {inProgressCourses}
            </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">
              In Progress
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {certificate.length}
            </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">
              Certificates
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Middle Grid: MY PROGRESS & RECENT ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MY PROGRESS */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
                My Progress
              </h2>
            </div>
            <Link
              to="/student/progress"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Overall Completion
              </span>
              <span className="text-2xl font-black text-blue-600">
                {progressPercentage}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="text-xs text-slate-500 text-right">
              {progressPercentage === 100
                ? 'Awesome! You have completed all your enrolled courses.'
                : progressPercentage > 0
                  ? 'Great progress! Keep completing lessons to earn your certificates.'
                  : 'Start your first lesson to track your completion progress.'}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-emerald-700">
                {completeCourse}
              </div>
              <div className="text-xs font-bold text-emerald-800 mt-0.5">
                Completed
              </div>
            </div>

            <div className="bg-amber-50/70 border border-amber-100 rounded-xl p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-amber-700">
                {inProgressCourses}
              </div>
              <div className="text-xs font-bold text-amber-800 mt-0.5">
                In Progress
              </div>
            </div>

            <div className="bg-slate-100/70 border border-slate-200/80 rounded-xl p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-slate-700">
                {notStartedCourses}
              </div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">
                Not Started
              </div>
            </div>
          </div>
        </div>

        {/* RECENT ACTIVITY */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
              Recent Activity
            </h2>
            <span className="text-xs font-semibold text-slate-400">Timeline</span>
          </div>

          {recentActivities.length > 0 ? (
            <div className="space-y-4 pt-1">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex items-start gap-3.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${act.type === 'completed'
                        ? 'bg-emerald-100 text-emerald-600'
                        : 'bg-blue-100 text-blue-600'
                      }`}
                  >
                    {act.type === 'completed' ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <PlayCircle className="w-4 h-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800">
                      {act.title}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {act.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-6 text-center">
              No recent activity yet. Enroll in a course to get started!
            </p>
          )}
        </div>
      </div>

      {/* CONTINUE LEARNING SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Continue Learning
          </h2>
          <Link
            to="/student/courses"
            className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>All Enrolled Courses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center text-sm text-slate-500">
            Loading your courses...
          </div>
        ) : enrollment.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {enrollment.slice(0, 3).map((item) => {
              const courseData = item.course || {};
              const courseId = courseData._id;
              const pct =
                item.status === 'completed'
                  ? 100
                  : progressByCourseId[courseId] || 0;

              return (
                <div
                  key={item._id}
                  className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="inline-block px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold capitalize">
                      {courseData.category?.name || courseData.level || 'Course'}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {courseData.title || 'Untitled Course'}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Instructor: {courseData.instructor?.name || 'EduLearn Mentor'}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold text-slate-600">
                        <span>Progress</span>
                        <span
                          className={`font-bold ${pct === 100 ? 'text-emerald-600' : 'text-blue-600'
                            }`}
                        >
                          {pct}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${pct === 100 ? 'bg-emerald-600' : 'bg-blue-600'
                            }`}
                          style={{ width: `${pct}%` }}
                        ></div>
                      </div>
                    </div>

                    <Link
                      to="/student/courses"
                      className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>
                        {pct === 100 ? 'Review Course' : 'Continue Course'}
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-600">
              You haven't enrolled in any courses yet.
            </p>
            <Link
              to="/student/browse-courses"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors"
            >
              Browse Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}