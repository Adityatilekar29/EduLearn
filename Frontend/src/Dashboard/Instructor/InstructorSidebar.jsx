import React, { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  Layers,
  Video,
  HelpCircle,
  FileQuestion,
  Users,
  BarChart3,
  User,
  LogOut,
  GraduationCap,
  X
} from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function InstructorSidebar({
  sidebarOpen,
  setSidebarOpen
}) {
  const { http } = AuthUser();
  const navigate = useNavigate();

  const [instructor, setInstructor] = useState({
    name: '',
    email: ''
  });

  const closeSidebar = () => {
    if (setSidebarOpen) {
      setSidebarOpen(false);
    }
  };

  // Fetch logged-in instructor details
  useEffect(() => {
    const fetchInstructor = async () => {
      try {
        const res = await http.get('/auth/getme');
        const user = res.data.user || res.data;

        setInstructor({
          name: user.name || 'Instructor',
          email: user.email || ''
        });
      } catch (error) {
        console.log(
          'Instructor profile error:',
          error.response?.data || error.message
        );
      }
    };

    fetchInstructor();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.clear();

    closeSidebar();
    navigate('/login');
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
      ? 'bg-blue-50 text-blue-600'
      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
    }`;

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
        <div className="h-[72px] px-6 border-b border-slate-100 flex items-center justify-between">
          <Link
            to="/instructor/dashboard"
            className="flex items-center gap-2.5"
            onClick={closeSidebar}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/30">
              <GraduationCap className="w-6 h-6" />
            </div>

            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                Edu<span className="text-blue-600">Learn</span>
              </span>

              <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider mt-1">
                Instructor Portal
              </span>
            </div>
          </Link>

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
            Teaching
          </div>

          <NavLink to="/instructor/dashboard" onClick={closeSidebar} className={navClass}>
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/instructor/courses" onClick={closeSidebar} className={navClass}>
            <BookOpen className="w-5 h-5" />
            <span>My Courses</span>
          </NavLink>

          <NavLink to="/instructor/create-course" onClick={closeSidebar} className={navClass}>
            <PlusCircle className="w-5 h-5" />
            <span>Create Course</span>
          </NavLink>

          <div className="pt-3 pb-2 px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Curriculum
          </div>

          <NavLink to="/instructor/sections" onClick={closeSidebar} className={navClass}>
            <Layers className="w-5 h-5" />
            <span>Sections</span>
          </NavLink>

          <NavLink to="/instructor/lessons" onClick={closeSidebar} className={navClass}>
            <Video className="w-5 h-5" />
            <span>Lessons</span>
          </NavLink>

          <NavLink to="/instructor/quizzes" onClick={closeSidebar} className={navClass}>
            <HelpCircle className="w-5 h-5" />
            <span>Quizzes</span>
          </NavLink>

          <NavLink to="/instructor/questions" onClick={closeSidebar} className={navClass}>
            <FileQuestion className="w-5 h-5" />
            <span>Questions</span>
          </NavLink>

          <div className="pt-3 pb-2 px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Management
          </div>

          <NavLink to="/instructor/students" onClick={closeSidebar} className={navClass}>
            <Users className="w-5 h-5" />
            <span>Students</span>
          </NavLink>

          <NavLink to="/instructor/analytics" onClick={closeSidebar} className={navClass}>
            <BarChart3 className="w-5 h-5" />
            <span>Analytics</span>
          </NavLink>

          <div className="pt-3 pb-2 px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Account
          </div>

          <NavLink to="/instructor/profile" onClick={closeSidebar} className={navClass}>
            <User className="w-5 h-5" />
            <span>Profile</span>
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </nav>

        {/* Instructor Profile Box */}
        <div className="p-3 border-t border-slate-100">
          <Link
            to="/instructor/profile"
            onClick={closeSidebar}
            className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-xl border border-slate-200/80"
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              {instructor.name
                ? instructor.name.charAt(0).toUpperCase()
                : <User className="w-5 h-5" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">
                {instructor.name || 'Instructor'}
              </div>

              <div className="text-[11px] text-slate-500 truncate">
                {instructor.email || 'Instructor account'}
              </div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}