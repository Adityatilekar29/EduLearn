
import React, { useEffect, useState } from 'react';
import {
  User,
  Mail,
  Award,
  BookOpen,
  Users
} from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';
import toast from 'react-hot-toast';
import ChangePassword from '../../components/ChangePassword';

export default function InstructorProfile() {
  const { http } = AuthUser();

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    headline: '',
    experience: '',
    bio: ''
  });

  const [courseCount, setCourseCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      // Fetch logged-in user profile
      const res = await http.get('/auth/getme');

      const user = res.data.user || res.data;

      setProfile({
        name: user.name || '',
        email: user.email || '',
        headline: user.headline || '',
        experience: user.experience || '',
        bio: user.bio || ''
      });

      // Fetch instructor courses
      try {
        const courseRes = await http.get('/courses/my-courses');

        const courses = courseRes.data.courses || [];
        setCourseCount(courses.length);
      } catch (error) {
        console.log('Courses fetch error:', error);
      }

      // Fetch enrolled students
      try {
        const studentRes = await http.get(
          '/enrollment/instructor/students'
        );

        setStudentCount(studentRes.data.totalStudents || 0);
      } catch (error) {
        console.log('Students fetch error:', error);
      }

    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error('Profile fetch karta ala nahi.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      // Replace with your actual update-profile endpoint
      const res = await http.put('/auth/update-profile', {
        headline: profile.headline,
        experience: profile.experience,
        bio: profile.bio
      });

      toast.success(
        res.data.message || 'Profile updated successfully!'
      );

      await fetchProfile();
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message ||
        'Profile update karta ala nahi.'
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20';

  if (loading) {
    return (
      <div className="p-10 text-center text-slate-500">
        Loading instructor profile...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Instructor Profile
        </h1>

        <p className="text-xs text-slate-500 mt-1">
          Manage your instructor bio, public details, and teaching credentials
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Profile Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-center space-y-4">

          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-extrabold text-3xl flex items-center justify-center mx-auto shadow-md">
            {profile.name
              ? profile.name.charAt(0).toUpperCase()
              : <User size={35} />}
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {profile.name || 'Instructor'}
            </h2>

            <p className="text-xs text-indigo-600 font-semibold">
              {profile.headline || 'Instructor'}
            </p>

            <p className="text-xs text-slate-400 mt-2">
              {profile.email}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-center">

            <div className="bg-slate-50 p-3 rounded-xl">
              <BookOpen className="w-5 h-5 mx-auto mb-1 text-blue-600" />

              <div className="text-base font-bold text-slate-900">
                {courseCount}
              </div>

              <div className="text-[10px] text-slate-500 font-semibold uppercase">
                Courses
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl">
              <Users className="w-5 h-5 mx-auto mb-1 text-emerald-600" />

              <div className="text-base font-bold text-emerald-600">
                {studentCount}
              </div>

              <div className="text-[10px] text-slate-500 font-semibold uppercase">
                Students
              </div>
            </div>
          </div>
        </div>

        {/* Right Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6"
        >
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
            Instructor Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={profile.name}
                readOnly
                className={inputClass}
              />

              <p className="text-[10px] text-slate-400">
                Name is read-only in this form.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={profile.email}
                readOnly
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Headline / Title
              </label>

              <input
                type="text"
                name="headline"
                value={profile.headline}
                onChange={handleChange}
                placeholder="e.g. React & Full-Stack Instructor"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Experience (Years)
              </label>

              <input
                type="number"
                min="0"
                name="experience"
                value={profile.experience}
                onChange={handleChange}
                placeholder="e.g. 3"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Biography
              </label>

              <textarea
                rows="4"
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                placeholder="Write something about your teaching experience..."
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition-colors"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>

        <ChangePassword/>
      </div>
    </div>
  );
}
