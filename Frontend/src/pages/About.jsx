import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Sparkles
} from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Empowering Global Minds</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Democratizing Technology Education Worldwide
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          EduLearn was founded with a singular conviction: that anyone, anywhere, should have access to world-class software engineering, design, and data science training without traditional barriers.
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            To provide practical, project-first education that transforms theoretical understanding into production-ready software skills. We focus on real-world industry tools, modern workflows, and career acceleration.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            To become the world's most trusted learning ecosystem where students, instructors, and hiring organizations collaborate seamlessly on verified skills and real portfolio artifacts.
          </p>
        </div>
      </div>

      {/* Stats Counter Row */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        <div>
          <h4 className="text-3xl sm:text-4xl font-extrabold text-blue-400">45,000+</h4>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Graduated Students</p>
        </div>
        <div>
          <h4 className="text-3xl sm:text-4xl font-extrabold text-emerald-400">120+</h4>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Curated Courses</p>
        </div>
        <div>
          <h4 className="text-3xl sm:text-4xl font-extrabold text-purple-400">85+</h4>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Expert Instructors</p>
        </div>
        <div>
          <h4 className="text-3xl sm:text-4xl font-extrabold text-amber-400">98.4%</h4>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Satisfaction Score</p>
        </div>
      </div>

      {/* Meet Our Instructors */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Meet Our Top Instructors
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Engineers, architects, and design leaders dedicated to your growth
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-4">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
              alt="John Doe"
              className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-blue-50"
            />
            <div>
              <h4 className="text-base font-bold text-slate-900">John Doe</h4>
              <p className="text-xs text-blue-600 font-semibold mt-0.5">Senior Fullstack Architect</p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500">
              <span>★ 4.9 • 10k+ Students</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-4">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
              alt="Sarah Jenkins"
              className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-purple-50"
            />
            <div>
              <h4 className="text-base font-bold text-slate-900">Sarah Jenkins</h4>
              <p className="text-xs text-purple-600 font-semibold mt-0.5">Python & Backend Specialist</p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500">
              <span>★ 4.8 • 8.5k Students</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-4">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
              alt="Elena Rostova"
              className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-amber-50"
            />
            <div>
              <h4 className="text-base font-bold text-slate-900">Elena Rostova</h4>
              <p className="text-xs text-amber-600 font-semibold mt-0.5">Lead Product & UI/UX Designer</p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500">
              <span>★ 4.9 • 9.8k Students</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-4">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
              alt="David Miller"
              className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-emerald-50"
            />
            <div>
              <h4 className="text-base font-bold text-slate-900">David Miller</h4>
              <p className="text-xs text-emerald-600 font-semibold mt-0.5">Principal Cloud & DevOps Architect</p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500">
              <span>★ 4.9 • 15k+ Students</span>
            </div>
          </div>
        </div>
      </div>

      {/* Join CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold">
          Join the EduLearn Movement Today
        </h2>
        <p className="text-sm text-blue-100 max-w-xl mx-auto">
          Whether you want to learn new skills or advance your career, start your journey on EduLearn.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="px-6 py-3 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-xl transition-colors text-sm"
          >
            Start Learning Now
          </Link>
          <Link
            to="/courses"
            className="px-6 py-3 border border-white/40 text-white hover:bg-white/10 font-bold rounded-xl transition-colors text-sm"
          >
            Browse All Courses
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
