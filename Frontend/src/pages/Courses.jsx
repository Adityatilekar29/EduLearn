import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import toast from 'react-hot-toast';
import AuthUser from '../Auth/AuthUser';
import { IMG_URL } from '../Helper/url_helper';

const Courses = () => {
  const { http } = AuthUser();

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // filter साठी
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 1. Approved courses आणणे
  const getCourses = async () => {
    try {
      const res = await http.get('/courses/public');
      setCourses(res.data.courses || []);
    } catch (error) {
      toast.error('Courses load not yet');
    } finally {
      setLoading(false);
    }
  };

  // 2. Categories आणणे (filter buttons साठी)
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

  const buttonClass = (active) =>
    `px-3 py-1.5 rounded-xl cursor-pointer ${active
      ? 'font-bold bg-blue-600 text-white shadow-xs'
      : 'font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200'
    }`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Explore All Courses
        </h1>
        <p className="text-sm text-slate-500">
          Discover top-rated courses taught by experienced industry professionals
        </p>
      </div>

      {/* Search + Category filter */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by course title or instructor..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto text-xs">
          <span
            onClick={() => setSelectedCategory('all')}
            className={buttonClass(selectedCategory === 'all')}
          >
            All Categories
          </span>

          {categories.map((category) => (
            <span
              key={category._id}
              onClick={() => setSelectedCategory(category._id)}
              className={buttonClass(selectedCategory === category._id)}
            >
              {category.name}
            </span>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      {loading ? (
        <p className="text-center text-slate-500 py-10">Loading courses...</p>
      ) : filteredCourses.length === 0 ? (
        <p className="text-center text-slate-500 py-10">No courses found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course._id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                {course.thumbnail ? (
                  <img
                    src={
                      course.thumbnail.startsWith("http")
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
    </div>
  );
};

export default Courses;