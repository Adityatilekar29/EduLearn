import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  GraduationCap,
  Briefcase,
  BookOpen,
  TrendingUp,
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function AdminDashboard() {

  const [getData, setGetData] = useState([]);
  const { http } = AuthUser();

  const getAdmindata = async () => {


    const token = localStorage.getItem("token");

    if (!token) {
      setGetData([]);
      return;
    }


    try {

      const res = await http.get("/admin/dashboard", {

        headers: {
          Authorization: `Bearer ${token}`
        }

      });


      console.log("admin data ", res.data);
      setGetData(res.data);

    } catch (error) {
      console.log(error);
    }

  }

  // Approve Course
  const approveCourse = async (id) => {

    try {

      const token = localStorage.getItem("token");

      const res = await http.put(
        `/courses/status/${id}`,
        {
          status: "approved"
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log(res.data.message);

      toast.success("Course Approved Successfully!");

      getAdmindata();

    } catch (error) {

      console.log(error);

      alert(error.response?.data?.message || "Something went wrong");

    }

  };


  // Reject Course
  const rejectCourse = async (id) => {

    try {

      const token = localStorage.getItem("token");

      const res = await http.put(
        `/courses/status/${id}`,
        {
          status: "rejected"
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log(res.data.message);

      toast.error("Course Rejected Successfully!");

      getAdmindata();

    } catch (error) {

      console.log(error);

      alert(error.response?.data?.message || "Something went wrong");

    }

  };

  useEffect(() => {
    getAdmindata();
  }, [])



  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-800 rounded-2xl p-6 sm:p-8 text-white shadow-lg shadow-blue-500/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold text-blue-100">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
            <span>EduLearn Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Admin Dashboard
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal">
            Platform overview, user management, and course approval queue.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/courses"
            className="px-5 py-2.5 bg-white text-blue-600 hover:bg-blue-50 text-sm font-bold rounded-xl shadow-xs transition-colors"
          >
            Review Courses
          </Link>
          <Link
            to="/admin/users"
            className="px-5 py-2.5 bg-blue-500/40 hover:bg-blue-500/60 border border-white/20 text-white text-sm font-bold rounded-xl transition-colors"
          >
            Manage Users
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Total Students */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {getData.stats?.totalStudents ?? 0}
            </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Total Students</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        {/* Total Instructors */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{getData.stats?.totalInstructors ?? 0}</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Total Instructors</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        {/* Total Courses */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{getData.stats?.totalCourses ?? 0}</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Total Courses</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Total Enrollments */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{getData.stats?.totalEnrollments ?? 0}</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Total Enrollments</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Grid: Pending Courses (Approval Queue) & Recent Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Courses Approval Table */}
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs space-y-0">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
                Pending Courses
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Courses awaiting admin verification</p>
            </div>
            <Link
              to="/admin/courses"
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Instructor</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">

                {getData.pendingCourses?.length > 0 ? (

                  getData.pendingCourses.map((course) => (

                    <tr key={course._id} className="hover:bg-slate-50/80 transition-colors">

                      <td className="px-5 py-3.5">
                        <div className="font-bold text-slate-900 text-xs">
                          {course.title}
                        </div>
                      </td>

                      <td className="px-5 py-3.5 text-xs text-slate-600">
                        {course.instructor?.name || "N/A"}
                      </td>

                      <td className="px-5 py-3.5 text-xs text-slate-500">
                        {course.category?.name || "N/A"}
                      </td>

                      <td className="px-5 py-3.5">
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700">
                          {course.status}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">

                          <button
                            type="button"
                            onClick={() => approveCourse(course._id)}
                            className="px-2.5 py-1 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg"
                          >
                            <Check className="w-3.5 h-3.5 inline" />
                            Approve
                          </button>

                          <button
                            type="button"
                            onClick={() => rejectCourse(course._id)}
                            className="px-2.5 py-1 cursor-pointer bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-lg border border-rose-200"
                          >
                            <X className="w-3.5 h-3.5 inline" />
                            Reject
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="5" className="text-center py-6 text-gray-500">
                      No Pending Courses
                    </td>
                  </tr>

                )}

              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Users Table */}
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs space-y-0">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
                Recent Users
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Newly registered platform members</p>
            </div>
            <Link
              to="/admin/users"
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">

                {getData.recentUsers?.length > 0 ? (

                  getData.recentUsers.map((user) => (

                    <tr key={user._id} className="hover:bg-slate-50/80 transition-colors">

                      <td className="px-5 py-3.5">

                        <div className="font-bold text-slate-900 text-xs">
                          {user.name}
                        </div>

                        <div className="text-[11px] text-slate-400">
                          {user.email}
                        </div>

                      </td>

                      <td className="px-5 py-3.5">

                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700">
                          {user.role}
                        </span>

                      </td>

                      <td className="px-5 py-3.5">

                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${user.status === "active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                          }`}>
                          {user.status}
                        </span>

                      </td>

                      <td className="px-5 py-3.5 text-right text-xs text-slate-500">

                        {new Date(user.createdAt).toLocaleDateString("en-IN")}

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="4" className="text-center py-6 text-gray-500">
                      No Recent Users
                    </td>
                  </tr>

                )}

              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
