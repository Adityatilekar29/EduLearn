import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Users,
  Clock,
  Star,
  PlusCircle,
  Pencil,
  Eye,
  ArrowRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function InstructorDashboard() {

  const [instructor, setInstructor] = useState([]);
  const [course, setCourse] = useState([]);
  const { http } = AuthUser();

  const getInstructor = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      setInstructor([]);
      return
    }

    try {

      // instructor data

      const res = await http.get("/auth/getme", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log('instructor data', res.data);
      setInstructor(res.data.user);


      // course 

      const response = await http.get("/courses/my-courses", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log('course data', response.data);
      setCourse(response.data.courses);


    } catch (error) {
      console.log(error);

    }

  }

  useEffect(() => {
    getInstructor();
  }, [])


  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white shadow-lg shadow-blue-500/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold text-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Instructor Portal Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {instructor.name} 👋
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal">
            "Inspire minds, teach skills, build the next generation!"
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/instructor/create-course"
            className="px-5 py-2.5 bg-white text-blue-600 hover:bg-blue-50 text-sm font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Course</span>
          </Link>
          <Link
            to="/instructor/courses"
            className="px-5 py-2.5 bg-blue-500/40 hover:bg-blue-500/60 border border-white/20 text-white text-sm font-bold rounded-xl transition-colors"
          >
            My Courses
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Total Courses Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{course.length}</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Total Courses</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Total Students Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">120</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Total Students</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Pending Approval Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">3</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Pending Approval</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Average Rating Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">4.8</div>
            <div className="text-xs font-semibold text-slate-500 mt-1">Average Rating</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Star className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent Courses Table Section */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs space-y-0">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
              Recent Courses
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Overview of your active and draft curriculum
            </p>
          </div>
          <Link
            to="/instructor/courses"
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
                <th className="px-5 py-3.5">Course</th>
                <th className="px-5 py-3.5">Students</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Rating</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {course.length > 0 ? (
                course.map((item, index) => (
                  <tr
                    key={item._id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="font-bold text-slate-900">
                        {item.title}
                      </div>

                      <div className="text-xs text-slate-400">
                        {item.category?.name}
                      </div>
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-700">
                      -
                    </td>

                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700">
                        {item.status || "Pending"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-xs text-slate-400">
                        N/A
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to="/instructor/courses"
                          className="p-1.5 border border-slate-200 rounded-lg text-slate-600 hover:text-blue-600"
                          title="Edit Course"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>

                        <Link
                          to="/courses"
                          className="p-1.5 border border-slate-200 rounded-lg text-slate-600 hover:text-blue-600"
                          title="View Course"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))  
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    No courses found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
