import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Compass,
  TrendingUp,
  HelpCircle,
  Award,
  Star,
  User,
  LogOut,
  GraduationCap,
  X
} from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function StudentSidebar({ sidebarOpen, setSidebarOpen }) {
  const closeSidebar = () => {
    if (setSidebarOpen) {
      setSidebarOpen(false);
    }
  };


  const [student, setStudent] = useState({
    name: "",
    email: ""
  });
  const { http } = AuthUser();

  const getStudent = async () => {

    const token = localStorage.getItem("token");

    console.log(" TOKEN:", token);

    if (!token) {
      setStudent({});
      return;
    }

    try {

      const res = await http.get("/auth/getme", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("GETME RESPONSE:", res.data);

      setStudent({
        ...res.data.user
      });

    } catch (error) {

      console.log(
        "GETME ERROR:",
        error.response?.data
      );
    }
  };

  useEffect(() => {
    getStudent();
  }, [])



  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Brand Header */}
        <div className="h-18 px-6 border-b border-slate-100 flex items-center justify-between">
          <Link to="/student/dashboard" className="flex items-center gap-2.5" onClick={closeSidebar}>
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/30">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                Edu<span className="text-blue-600">Learn</span>
              </span>
              <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider mt-1">
                Student Portal
              </span>
            </div>
          </Link>

          {/* Close button on mobile */}
          <button
            type="button"
            onClick={closeSidebar}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Menu
          </div>

          <NavLink
            to="/student/dashboard"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/student/courses"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <BookOpen className="w-5 h-5" />
            <span>My Courses</span>
          </NavLink>

          <NavLink
            to="/student/browse-courses"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <Compass className="w-5 h-5" />
            <span>Browse Courses</span>
          </NavLink>

          <NavLink
            to="/student/progress"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <TrendingUp className="w-5 h-5" />
            <span>My Progress</span>
          </NavLink>

          <NavLink
            to="/student/quizzes"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <HelpCircle className="w-5 h-5" />
            <span>Quizzes</span>
          </NavLink>

          <NavLink
            to="/student/certificates"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <Award className="w-5 h-5" />
            <span>Certificates</span>
          </NavLink>

          <NavLink
            to="/student/reviews"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <Star className="w-5 h-5" />
            <span>Reviews</span>
          </NavLink>

          <div className="pt-4 pb-2 px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Account
          </div>

          <NavLink
            to="/student/profile"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </NavLink>

          <Link
            to="/login"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Link>
        </nav>

        {/* Student Mini Profile Box at bottom */}
        <div className="p-3 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
              {student.name ? student.name.charAt(0).toUpperCase() : "S"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">{student.name}</div>
              <div className="text-[11px] text-slate-500 truncate">{student.email}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
