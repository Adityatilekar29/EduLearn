import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Pencil, Trash2, Eye, Star, Search, Filter } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';
import { IMG_URL } from '../../Helper/url_helper';
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

export default function InstructorCourses() {

  const [courses, setCourses] = useState([]);
  const { http, https } = AuthUser();


  const navigate = useNavigate();

  const getCourses = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      setCourses([]);
      return;
    }

    try {

      const res = await http.get("/courses/my-courses", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      console.log("Courses data", res.data);
      setCourses(res.data?.courses)

    } catch (error) {
      console.log(error);

    }

  }

  useEffect(() => {
    getCourses();
  }, [])

  const DeleteCourse = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await https.delete(`/courses.delete/${id}`);

        toast.success("Course deleted successfully!");

        // Course list punha fetch kar
        getCourses();
      } catch (error) {
        console.log(error.response?.data || error.message);
        toast.error("Course delete failed!");
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            My Courses
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your courses, lectures, and live offerings
          </p>
        </div>
        <Link
          to="/instructor/create-course"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create New Course</span>
        </Link>
      </div>

      {/* Search & Filter */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search your courses..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <select className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none">
            <option>All Categories</option>
            <option>Frontend</option>
            <option>Backend</option>
            <option>Full Stack</option>
          </select>
          <select className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none">
            <option>All Status</option>
            <option>Published</option>
            <option>Pending</option>
            <option>Draft</option>
          </select>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-5 py-3.5">Course</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Thumbnail</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Level</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((item) => (
                <tr
                  key={item._id}
                  className="hover:bg-slate-50/80 text-center transition-colors"
                >
                  <td className="px-5 py-4 font-bold text-slate-900">
                    {item.title}
                  </td>
                  <td className="px-5 py-4 text-xs font-semibold text-slate-600">
                    {item.category?.name}
                  </td>
                  <td className="px-5 py-4">
                    {item.thumbnail ? (
                      <img
                        src={
                          item.thumbnail.startsWith("http")
                            ? item.thumbnail
                            : `${IMG_URL}/${item.thumbnail}`
                        }
                        alt={item.title}
                        className="w-48 h-28 object-contain rounded-2xl mx-auto"
                      />
                    ) : (
                      <div className="w-48 h-28 flex items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg mx-auto">
                        <span className="text-5xl">📁</span>
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4 text-xs font-bold text-slate-900">
                    ₹{item.price}
                  </td>
                  <td className="px-5 py-4 text-xs font-semibold text-slate-700">
                    {item.level || "-"}
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/instructor/create-course?id=${item._id}`}
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => DeleteCourse(item._id)}
                        className="p-1.5 cursor-pointer border border-slate-200 rounded-lg text-red-600 hover:border-red-300"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
