import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User } from 'lucide-react';
import { useState } from 'react';
import AuthUser from '../Auth/AuthUser';
import toast from 'react-hot-toast';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });



  const { http } = AuthUser();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      toast.error("Please enter name");
      return;
    }

    if (!formData.email) {
      toast.error("Please enter email");
      return;
    }

    if (!formData.password) {
      toast.error("Please enter password");
      return;
    }

    if (!formData.role) {
      toast.error("Please select role");
      return;
    }

    try {
      const res = await http.post("/auth/register", formData);

      console.log(res.data);

      toast.success("Registered successfully");

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "student"
      });

      navigate("/login");

    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    }
  };



  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   navigate('/student/dashboard');
  // };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="w-full max-w-md space-y-6">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-7 sm:p-9 space-y-6">
          {/* Logo & Header */}
          <div className="text-center space-y-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                Edu<span className="text-blue-600">Learn</span>
              </span>
            </Link>

            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight pt-2">
              Create an Account
            </h2>
            <p className="text-xs text-slate-500">
              Join EduLearn to start learning today
            </p>
          </div>

          {/* Toggle */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
            <Link
              to="/login"
              className="py-2 text-slate-600 hover:text-slate-900 rounded-lg text-center"
            >
              Login
            </Link>
            <button
              type="button"
              className="py-2 bg-blue-600 text-white rounded-lg shadow-xs"
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4 pt-1">

            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Full Name
              </label>

              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Aditya Sharma"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Role */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Select Role
              </label>

              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none cursor-pointer"
                >
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            {/* Register */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/25 transition-colors cursor-pointer"
            >
              Register
            </button>

          </form>

          <div className="text-center pt-1 text-xs text-slate-500">
            <span>Already have an account? </span>
            <Link to="/login" className="font-bold text-blue-600 hover:underline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
