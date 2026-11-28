import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, ArrowRight, BookOpen } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';
import { IMG_URL } from '../../Helper/url_helper';

export default function StudentBrowseCourses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const { http } = AuthUser();

  const getCourses = async () => {
    try {
      const res = await http.get('/courses/public');

      console.log('Courses Data:', res.data);

      // API response मध्ये courses array असल्यास
      setCourses(
        Array.isArray(res.data.courses) ? res.data.courses : []
      );
    } catch (error) {
      console.log('Courses Error:', error.response?.data);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Browse Courses
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Explore online courses and upgrade your skills
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">

        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search all courses..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <Link
          to="/courses"
          className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
        >
          <span>View Public Catalog</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {loading ? (
          <p className="text-sm text-slate-500">
            Loading courses...
          </p>
        ) : filteredCourses.length === 0 ? (
          <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />

            <h3 className="text-base font-bold text-slate-800">
              No Courses Found
            </h3>

            <p className="text-xs text-slate-500 mt-2">
              No approved courses are available right now.
            </p>
          </div>
        ) : (
          filteredCourses.map((data) => (
            <div
              key={data._id}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-4"
            >

              <div className="space-y-3">

                {/* Category */}
                <div className="flex justify-between items-center text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold">
                    {typeof data.category === 'object'
                      ? data.category?.name || 'Course'
                      : 'Course'}
                  </span>

                  {data.reviewCount > 0 && (
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {data.rating}
                    </span>
                  )}
                </div>

                {/* Thumbnail */}
                {data.thumbnail && (
                  <img
                    src={IMG_URL + '/' + data.thumbnail}
                    alt={data.title}
                    className="w-full h-40 object-cover rounded-xl"
                  />
                )}

                {/* Course Title */}
                <h3 className="text-base font-bold text-slate-900">
                  {data.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed">
                  {data.description}
                </p>

                {/* Instructor */}
                <p className="text-xs text-slate-500">
                  Instructor:{' '}
                  {typeof data.instructor === 'object'
                    ? data.instructor?.name || 'Instructor'
                    : 'Instructor'}
                </p>

              </div>

              {/* Price and View Button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">

                <span className="text-base font-extrabold text-slate-900">
                  {Number(data.price) === 0
                    ? 'Free'
                    : `₹${data.price}`}
                </span>

                <Link
                  to={`/courses/${data._id}`}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                >
                  View Course
                </Link>

              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}