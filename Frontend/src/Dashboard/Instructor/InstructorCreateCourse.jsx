import React, { useState } from 'react';
import { Upload, ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthUser from '../../Auth/AuthUser';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

export default function InstructorCreateCourse() {

  const [crtcourse, setCrtcourse] = useState({
    title: "",
    description: "",
    instructor: "",
    category: "",
    thumbnail: "",
    price: "",
    level: "",
    status: "",
  });

  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const { https } = AuthUser();

  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  console.log("id data", id);
  console.log(window.location.href);


  useEffect(() => {
    if (id) {
      const getCourse = async () => {
        try {
          const res = await https.get(`/courses/${id}`);

          console.log("COURSE DATA:", res.data);

          setCrtcourse({
            title: res.data.course.title || "",
            description: res.data.course.description || "",
            instructor: res.data.course.instructor || "",
            category: res.data.course.category?._id || res.data.course.category || "",
            thumbnail: "",
            price: res.data.course.price || "",
            level: res.data.course.level || "",
            status: res.data.course.status || "",
          });
        } catch (error) {
          console.log("ERROR:", error.response?.data || error.message);
        }
      };

      getCourse();
    }
  }, [id]);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await https.get("/category/get");
        setCategories(res.data.categories);
      } catch (error) {
        console.log(error);
      }
    };

    getCategories();
  }, []);


  const CreateCourse = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("title", crtcourse.title);
      formData.append("description", crtcourse.description);
      formData.append("category", crtcourse.category);
      formData.append("price", crtcourse.price);
      formData.append("level", crtcourse.level);

      if (crtcourse.thumbnail) {
        formData.append("thumbnail", crtcourse.thumbnail);
      }

      const res = id
        ? await https.put(`/courses/update/${id}`, formData)
        : await https.post("/courses/create", formData);

      toast.success(id ? "Course updated successfully!" : "Course created successfully!");

      navigate("/instructor/courses");

      console.log(res.data);

      setCrtcourse({
        title: "",
        description: "",
        instructor: "",
        category: "",
        thumbnail: "",
        price: "",
        level: "",
        status: "",
      });

      e.target.reset();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };


  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            to="/instructor/courses"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Courses</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Create New Course
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Fill in details to create and publish a new course
          </p>
        </div>
      </div>

      {/* Course Form */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <form onSubmit={CreateCourse}>
          {/* Course Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Course Title</label>
            <input
              type="text" value={crtcourse.title} onChange={(e) => setCrtcourse({ ...crtcourse, title: e.target.value })}
              placeholder="e.g. Master Modern React & Next.js from Scratch"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Description</label>
            <textarea value={crtcourse.description} onChange={(e) => setCrtcourse({ ...crtcourse, description: e.target.value })}
              rows="4"
              placeholder="Provide an overview of what students will learn in this course..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            ></textarea>
          </div>

          {/* Category & Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Category</label>
              <select
                value={crtcourse.category}
                onChange={(e) =>
                  setCrtcourse({
                    ...crtcourse,
                    category: e.target.value
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800"
              >
                <option value="">Select Category</option>

                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Level</label>
              <select value={crtcourse.level} onChange={(e) => setCrtcourse({ ...crtcourse, level: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                <option value="">Select Level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Price & Thumbnail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Price (₹)
              </label>

              <input
                type="number"
                value={crtcourse.price}
                onChange={(e) =>
                  setCrtcourse({ ...crtcourse, price: e.target.value })
                }
                placeholder="e.g. 1999"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Thumbnail Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setCrtcourse({
                    ...crtcourse,
                    thumbnail: e.target.files[0]
                  })
                }
                className="w-full border-2 cursor-pointer border-dashed border-slate-200 rounded-xl p-4 bg-slate-50"
              />
            </div>

          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              {id ? "Update" : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
