
import React, { useEffect, useState } from 'react';
import { TrendingUp, Award, Clock, CheckCircle2 } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function StudentProgress() {
  const [progress, setProgress] = useState([]);
  const [courseProgress, setCourseProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  const { http } = AuthUser();

  const getProgress = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      setProgress([]);
      setCourseProgress([]);
      setLoading(false);
      return;
    }

    try {
      const res = await http.get('/progress/my-progress', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log('My Progress:', res.data);

      setProgress(res.data.progress || []);
      setCourseProgress(res.data.courseProgress || []);
    } catch (error) {
      console.log('Progress Error:', error.response?.data || error.message);
      setProgress([]);
      setCourseProgress([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProgress();
  }, []);

  // Overall completion: average of course percentages
  const overallCompletion =
    courseProgress.length === 0
      ? 0
      : Math.round(
        courseProgress.reduce(
          (total, course) => total + (course.percentage || 0),
          0
        ) / courseProgress.length
      );

  // Total completed lesson records
  const completedLessons = progress.filter(
    (item) => item.completed === true
  ).length;

  // Number of courses with progress records
  const totalCourses = courseProgress.length;

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          My Progress
        </h1>

        <p className="text-xs text-slate-500 mt-1">
          Track your overall learning progress, completion rates, and milestones
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* Overall Completion */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Overall Completion
            </div>
            <TrendingUp className="text-blue-600" size={20} />
          </div>

          <div className="text-3xl font-black text-blue-600 mt-2">
            {overallCompletion}%
          </div>

          <div className="w-full bg-slate-100 rounded-full h-2 mt-3 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${overallCompletion}%` }}
            />
          </div>
        </div>

        {/* Completed Lessons */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Lessons Completed
            </div>
            <Clock className="text-emerald-600" size={20} />
          </div>

          <div className="text-3xl font-black text-emerald-600 mt-2">
            {completedLessons}
          </div>

          <p className="text-[11px] text-slate-400 mt-2">
            Across {totalCourses} courses with progress
          </p>
        </div>

        {/* Completed Courses */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Courses Completed
            </div>
            <Award className="text-purple-600" size={20} />
          </div>

          <div className="text-3xl font-black text-purple-600 mt-2">
            {
              courseProgress.filter(
                (course) => course.status === 'Completed'
              ).length
            }
          </div>

          <p className="text-[11px] text-slate-400 mt-2">
            Courses with 100% lesson completion
          </p>
        </div>
      </div>

      {/* Course Breakdown */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
        <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
          Course Breakdown
        </h2>

        {loading ? (
          <div className="text-center py-8 text-slate-500">
            Loading progress...
          </div>
        ) : courseProgress.length > 0 ? (
          <div className="space-y-4">
            {courseProgress.map((course) => (
              <div
                key={course.course?._id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-3"
              >
                {/* Course Title and Percentage */}
                <div className="flex justify-between items-start gap-3 text-sm font-bold text-slate-800">
                  <span>{course.course?.title || 'Untitled Course'}</span>

                  <span className="text-blue-600 shrink-0">
                    {course.percentage || 0}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, course.percentage || 0)
                      )}%`,
                    }}
                  />
                </div>

                {/* Lesson Count and Status */}
                <div className="flex justify-between items-center gap-3 text-[11px] text-slate-500 pt-1">
                  <span>
                    {course.completedLessons || 0} of{' '}
                    {course.totalLessons || 0} lessons completed
                  </span>

                  <span
                    className={
                      course.status === 'Completed'
                        ? 'text-emerald-600 font-semibold'
                        : 'text-slate-500'
                    }
                  >
                    {course.status || 'Not Started'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle2
              size={40}
              className="mx-auto text-slate-300 mb-3"
            />

            <p className="font-semibold text-slate-600">
              No course progress available yet.
            </p>

            <p className="text-sm text-slate-400 mt-1">
              Your progress will appear here when lesson progress is recorded.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
