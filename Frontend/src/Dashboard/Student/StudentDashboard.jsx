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
  Check,
  FileCheck
} from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function StudentDashboard() {

  const [student, setStudent] = useState(null);
  const [enrollment, setEnrollment] = useState([]);
  const [certificate, setCertificate] = useState([]);
  const [progress, setProgress] = useState([]);
  const { http } = AuthUser()

  const getStudent = async () => {

    const token = localStorage.getItem("token")

    console.log("Student Token", token);

    if (!token) {
      setStudent(null);
      return;
    }

    try {

      // Student Info

      const res = await http.get("/auth/getme", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("GETME RESPONSE:", res.data);
      setStudent(res.data);


      // Enrollment Info

      const getenrollment = await http.get("/enrollment/get", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("enrollment Data", getenrollment);
      setEnrollment(getenrollment.data.enrollments)



      // Certificate Info

      const getCertificate = await http.get("/get/my-certificates", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      console.log("certificate Data ", getCertificate);
      setCertificate(getCertificate.data.certificates)


      // Progress Info

      const getProgress = await http.get("/progress/my-progress", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      console.log("progress Data ", getProgress.data);
      setProgress(getProgress.data.progress)


    } catch (error) {
      console.log(
        "GETME ERROR:",
        error.response?.data
      );

      setStudent(null);
    }

  }

  useEffect(() => {
    getStudent();
  }, [])

  const completeCourse = enrollment.filter(
    (item) => item.status === "completed"
  ).length

  const inProgressCourses = enrollment.filter(
    (item) => item.status === "active"
  ).length

  const progressPercentage = 0;


  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white shadow-lg shadow-blue-500/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold text-blue-100">
            <Flame className="w-3.5 h-3.5 text-amber-300" />
            <span>3 Days Learning Streak!</span>
          </div>



          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {student?.user?.name} 👋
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
        {/* Enrolled Courses Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{enrollment.length}</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Enrolled Courses</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Completed Courses Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight"> {completeCourse} </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Completed Courses</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* In Progress Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight"> {inProgressCourses} </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">In Progress</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Certificates Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{certificate.length}</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Certificates</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Middle Grid: MY PROGRESS & RECENT ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MY PROGRESS (Span 2 columns on lg) */}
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

          {/* Progress Bar & Big Percentage */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Overall Completion
              </span>
              <span className="text-2xl font-black text-blue-600">{progress.length}%</span>
            </div>
            {/* Progress Track */}
            <div className="w-full bg-slate-200 rounded-full h-3.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full"
              style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="text-xs text-slate-500 text-right">
              Great progress! You are more than halfway through your enrolled goals.
            </div>
          </div>

          {/* Progress Breakdown Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-emerald-700">{completeCourse}</div>
              <div className="text-xs font-bold text-emerald-800 mt-0.5">Completed</div>
            </div>

            <div className="bg-amber-50/70 border border-amber-100 rounded-xl p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-amber-700">{inProgressCourses}</div>
              <div className="text-xs font-bold text-amber-800 mt-0.5">In Progress</div>
            </div>

            <div className="bg-slate-100/70 border border-slate-200/80 rounded-xl p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-slate-700">1</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Not Started</div>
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

          <div className="space-y-4 pt-1">
            {/* Activity 1 */}
            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-800">
                  Completed: React Introduction
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">2 hours ago</p>
              </div>
            </div>

            {/* Activity 2 */}
            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                <PlayCircle className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-800">
                  Started: Node.js Basics
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">Yesterday</p>
              </div>
            </div>

            {/* Activity 3 */}
            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                <FileCheck className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-800">
                  Completed Quiz: HTML Basics
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">3 days ago • Score: 95%</p>
              </div>
            </div>
          </div>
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

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Course Card 1 */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="inline-block px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold">
                Frontend Development
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                React.js Complete Course
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Instructor: John Doe
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Progress</span>
                  <span className="text-blue-600 font-bold">80%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>

              <Link
                to="/courses"
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Continue Course</span>
              </Link>
            </div>
          </div>

          {/* Course Card 2 */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold">
                Backend Development
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                Node.js for Beginners
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Instructor: Amit Sharma
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Progress</span>
                  <span className="text-emerald-600 font-bold">45%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>

              <Link
                to="/courses"
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Continue Course</span>
              </Link>
            </div>
          </div>

          {/* Course Card 3 */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="inline-block px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-bold">
                Full Stack
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                Full-Stack Web Development
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Instructor: Sarah Jenkins
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Progress</span>
                  <span className="text-purple-600 font-bold">20%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div className="bg-purple-600 h-full rounded-full" style={{ width: '20%' }}></div>
                </div>
              </div>

              <Link
                to="/courses"
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Continue Course</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
