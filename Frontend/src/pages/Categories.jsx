import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AuthUser from '../Auth/AuthUser';
import { IMG_URL } from '../Helper/url_helper';

const Categories = () => {
  const { http } = AuthUser();

  const [categories, setCategories] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const catRes = await http.get('/category/get');
        const courseRes = await http.get('/courses/public');
        setCategories(catRes.data.categories || []);
        setCourses(courseRes.data.courses || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // एका category मध्ये किती courses आहेत
  const countCourses = (categoryId) =>
    courses.filter((c) => c.category?._id === categoryId).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Explore Course Categories
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          Dive into specialized tech disciplines designed to build relevant skills from beginner fundamentals to advanced production architecture.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-slate-500 py-10">Loading categories...</p>
      ) : categories.length === 0 ? (
        <p className="text-center text-slate-500 py-10">No categories found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl border border-slate-100 hover:border-blue-200 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center bg-blue-50 text-2xl group-hover:scale-110 transition-transform">
                    {item.image ? (
                      <img
                        src={
                          item.image.startsWith("http")
                            ? item.image
                            : `${IMG_URL}/${item.image}`
                        }
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    ) : (
                      "📚"
                    )}
                  </div>
                  <span className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                    {countCourses(item._id)} Courses
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  <span>Browse Courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;