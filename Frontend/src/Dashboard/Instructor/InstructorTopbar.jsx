import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Bell, Search, ExternalLink, PlusCircle, User } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function InstructorTopbar({ sidebarOpen, setSidebarOpen }) {

  const [instructor, setInstructor] = useState([]);
  const { http } = AuthUser();

  const getInstructor = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      setInstructor([]);
      return
    };

    try {

      // instructor data

      const res = await http.get("/auth/getme", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log('instructor data', res.data);
      setInstructor(res.data.user);

    } catch (error) {
      console.log(error);

    }

  };

  useEffect(() => {
    getInstructor();
  }, [])

  return (
    <header className="sticky top-0 z-30 h-18 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Hamburger & Search */}
      <div className="flex items-center gap-3 flex-1 max-w-lg">
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Bar */}
        <div className="relative w-full hidden sm:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search your courses, students, lessons..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Right: Actions & User Info */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Quick New Course Button */}
        <Link
          to="/instructor/create-course"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Course</span>
        </Link>

        {/* Quick link to public website */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50/50 rounded-lg transition-colors"
          title="Visit Main Website"
        >
          <span className="hidden sm:inline">Main Site</span>
          <ExternalLink className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
        </Link>

        {/* Notification Bell */}
        <button
          type="button"
          className="relative p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white"></span>
        </button>

        {/* Vertical divider */}
        <div className="h-6 w-[1px] bg-slate-200 hidden sm:block"></div>

        {/* Instructor Profile Pill */}

        <Link
          to="/instructor/profile"
          className="flex items-center gap-2.5 p-1 sm:px-2.5 sm:py-1.5 rounded-xl hover:bg-slate-50 transition-colors"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
            {instructor.name
              ? instructor.name.charAt(0).toUpperCase()
              : <User className="w-5 h-5" />}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-bold text-slate-900 leading-tight">{instructor.name}</div>
            <div className="text-[10px] text-indigo-600 font-semibold leading-tight">{instructor.role}</div>
          </div>
        </Link>
      </div>
    </header>
  );
}
