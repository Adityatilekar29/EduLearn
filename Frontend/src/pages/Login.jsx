import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import AuthUser from '../Auth/AuthUser';
import { useState } from 'react';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  const { http } = AuthUser();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      toast.error("Please enter email");
      return;
    }

    if (!formData.password) {
      toast.error("Please enter password");
      return;
    }

    try {
      const response = await http.post("/auth/login", formData);

      console.log("LOGIN RESPONSE:", response.data);

      const data = response.data;

      // JWT token save
      localStorage.setItem("token", data.token);

      // User data save
      localStorage.setItem("user", JSON.stringify(data.userData));

      toast.success("Login successfully");

      // Role based redirect
      if (data.userData.role === "student") {
        navigate("/student/dashboard");
      }
      else if (data.userData.role === "instructor") {
        navigate("/instructor/dashboard");
      }
      else if (data.userData.role === "admin") {
        navigate("/admin/dashboard");
      }

      setFormData({
        email: "",
        password: ""
      });

    } catch (error) {
      console.log("LOGIN ERROR:", error);

      toast.error(
        error.response?.data?.message || "Login failed"
      );
    }
  };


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
              Welcome Back
            </h2>
            <p className="text-xs text-slate-500">
              Sign in to your EduLearn account
            </p>
          </div>

          {/* Login / Register Tab toggle */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
            <button
              type="button"
              className="py-2 bg-blue-600 text-white rounded-lg shadow-xs"
            >
              Login
            </button>
            <Link
              to="/register"
              className="py-2 text-slate-600 hover:text-slate-900 rounded-lg text-center"
            >
              Register
            </Link>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 pt-1">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input name='email' value={formData.email} onChange={handleChange}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input name='password' value={formData.password} onChange={handleChange}
                  type="password"
                  placeholder="Enter your password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/25 transition-colors cursor-pointer"
            >
              Login
            </button>
          </form>

          {/* Bottom Footer note */}
          <div className="text-center pt-2 text-xs text-slate-500">
            <span>Don't have an account? </span>
            <Link to="/register" className="font-bold text-blue-600 hover:underline">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
