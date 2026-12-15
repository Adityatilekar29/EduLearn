import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Award,
  Star,
  Search
} from 'lucide-react';
import toast from 'react-hot-toast';
import AuthUser from '../Auth/AuthUser';
import { IMG_URL } from '../Helper/url_helper';

const Home = () => {
  const { http } = AuthUser();

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 1. Approved courses आणणे
  const getCourses = async () => {
    try {
      const res = await http.get('/courses/public');
      setCourses(res.data.courses || []);
    } catch (error) {
      toast.error('Courses load Not yet');
    } finally {
      setLoading(false);
    }
  };

  // 2. Categories आणणे
  const getCategories = async () => {
    try {
      const res = await http.get('/category/get');
      setCategories(res.data.categories || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCourses();
    getCategories();
  }, []);

  // 3. Search आणि category प्रमाणे गाळणे
  const filteredCourses = courses.filter((course) => {
    const text = search.toLowerCase();

    const matchSearch =
      course.title.toLowerCase().includes(text) ||
      (course.instructor?.name || '').toLowerCase().includes(text);

    const matchCategory =
      selectedCategory === 'all' || course.category?._id === selectedCategory;

    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 pb-12 sm:pb-20 bg-gradient-to-b from-blue-50/60 via-slate-50/40 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 text-blue-700 text-xs font-bold border border-blue-200/60">
                <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                <span>Start Learning Anytime, Anywhere</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Learn New Skills <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700">
                  Build Your Future
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Access high-quality courses from expert instructors and take your career to the next level. Hands-on projects, industry certifications, and interactive lessons.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/courses"
                  className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/register"
                  className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl flex items-center justify-center transition-all"
                >
                  Join for Free
                </Link>
              </div>

              {/* Dynamic Stats */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
                <div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {courses.length}+
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Live Courses</p>
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {categories.length}+
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Categories</p>
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900">4.9/5</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Student Rating</p>
                </div>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-md lg:max-w-lg">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 aspect-[4/3.8]">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
                    alt="Student Learning on EduLearn"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="absolute -top-4 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-100/80">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                      Study Flow
                    </span>
                  </div>
                  <div className="space-y-1 text-xs font-semibold text-slate-700">
                    <div className="flex items-center gap-1.5 text-blue-600">✦ Learn</div>
                    <div className="flex items-center gap-1.5 text-emerald-600">✦ Practice</div>
                    <div className="flex items-center gap-1.5 text-purple-600">✦ Grow</div>
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-slate-100/80 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/30">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-extrabold text-slate-900">4.9 / 5.0</span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">Certified Instructors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Trending Courses</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Popular Courses
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Handpicked top-rated courses by our expert instructor community
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Search & Category Filters (Scrollbar लपवलेला) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${selectedCategory === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              All Courses
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => setSelectedCategory(cat._id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${selectedCategory === cat._id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses or instructor..."
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        {/* Course Grid (Max 6 on Home) */}
        {loading ? (
          <p className="text-center text-slate-500 py-10">Loading courses...</p>
        ) : filteredCourses.length === 0 ? (
          <p className="text-center text-slate-500 py-10">No courses found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.slice(0, 6).map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  {course.thumbnail ? (
                    <img
                      src={
                        course.thumbnail.startsWith('http')
                          ? course.thumbnail
                          : `${IMG_URL}/${course.thumbnail}`
                      }
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-5xl">
                      📘
                    </div>
                  )}

                  {course.category?.name && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-bold rounded-lg bg-slate-900/80 text-white">
                      {course.category.name}
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-xs text-slate-500">
                      {course.instructor?.name || 'Instructor'}
                      {course.instructor?.headline ? ` • ${course.instructor.headline}` : ''}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-bold text-amber-500">
                        {course.reviewCount > 0
                          ? `★ ${course.rating} (${course.reviewCount})`
                          : 'New'}
                      </span>

                      <span className="text-xs font-bold text-slate-900">
                        {course.price > 0 ? `₹${course.price}` : 'Free'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    <Link
                      to={`/courses/${course._id}`}
                      className="flex-1 py-2 text-center text-xs font-bold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl"
                    >
                      Details
                    </Link>
                    <Link
                      to={`/courses/${course._id}`}
                      className="flex-1 py-2 text-center text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl"
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA Banner */}
        <section className="max-w-7xl mt-12 mx-auto">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-3xl p-8 sm:p-12 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-500/20">
            <div className="max-w-xl space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to Accelerate Your Career?
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Join thousands of professionals already mastering high-demand skills on EduLearn today.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/register"
                className="px-7 py-3.5 bg-white text-blue-700 hover:bg-blue-50 text-sm font-bold rounded-xl shadow-md transition-colors"
              >
                Get Started
              </Link>

              <Link
                to="/courses"
                className="px-6 py-3.5 border border-white/40 text-white hover:bg-white/10 text-sm font-bold rounded-xl transition-colors"
              >
                Browse Catalog
              </Link>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
};

export default Home;