import React, { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Award, BookOpen } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function StudentProfile() {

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


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Student Profile
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage your personal details and account settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Summary Card */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs text-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-extrabold text-3xl flex items-center justify-center mx-auto shadow-md shadow-blue-500/20">
            {student.name ? student.name.charAt(0).toUpperCase() : "S"}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{student.name}</h2>
            <p className="text-xs text-blue-600 font-semibold">Student Learner</p>
            <p className="text-[11px] text-slate-400 mt-1">Member since August 2026</p>
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-center">
            <div className="bg-slate-50 p-2.5 rounded-xl">
              <div className="text-base font-bold text-slate-900">5</div>
              <div className="text-[10px] text-slate-500 font-semibold uppercase">Enrolled</div>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl">
              <div className="text-base font-bold text-emerald-600">2</div>
              <div className="text-[10px] text-slate-500 font-semibold uppercase">Completed</div>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Form Details */}
        <div className="lg:col-span-2 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <div className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800">
                {student.name || "Not available"}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <div className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800">
                {student.email || "Not available"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
