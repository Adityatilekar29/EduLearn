
import React, { useState, useEffect } from 'react';
import { PlusCircle, Pencil, Trash2 } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';
import toast from 'react-hot-toast';

export default function InstructorSections() {
  const { http } = AuthUser();

  const [section, setSection] = useState({
    title: "",
    course: "",
    order: "",
  });

  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");

  const [editId, setEditId] = useState(null);

  const handleEdit = (item) => {
    setEditId(item._id);

    setSection({
      title: item.title,
      course: item.course,
      order: item.order,
    });

    setSelectedCourse(item.course);
  };

  // Get Instructor Courses
  useEffect(() => {
    const getCourses = async () => {
      try {
        const res = await http.get("/courses/my-courses");
        setCourses(res.data.courses || []);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    getCourses();
  }, []);

  // Get Sections By Course
  const getSections = async (courseId) => {
    if (!courseId) return;

    try {
      const res = await http.get(`/section/course/${courseId}`);

      console.log("Course ID:", courseId);
      console.log("Sections API Response:", res.data);

      setSections(res.data.sections || []);
    } catch (error) {
      console.log("GET Sections Error:", error.response?.data || error.message);
    }
  };

  // Select Course
  const handleCourseChange = (e) => {
    const courseId = e.target.value;

    setSelectedCourse(courseId);
    setSection({
      ...section,
      course: courseId,
    });

    getSections(courseId);
  };

  // Create Section
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await http.put(`/section/update/${editId}`, {
          ...section,
          order: Number(section.order),
        });

        toast.success("Section Updated Successfully!");
        setEditId(null);
      } else {
        await http.post("/section/create", {
          ...section,
          order: Number(section.order),
        });

        toast.success("Section Created Successfully!");
      }

      await getSections(section.course);

      setSection({
        title: "",
        course: section.course,
        order: "",
      });
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error("Operation Failed!");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this section?")) {
      return;
    }

    try {
      await http.delete(`/section/delete/${id}`);

      toast.success("Section Deleted Successfully!");

      getSections(selectedCourse);
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error("Delete Failed!");
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Course Sections
          </h1>

          <p className="text-xs text-slate-500 mt-1">
            Organize modules and sections across your courses
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            document.getElementById("section-title")?.focus()
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Section</span>
        </button>
      </div>

      {/* Section Form */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xs">

        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-7">
          QUICK ADD SECTION
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {/* Section Title */}
            <div>
              <label
                htmlFor="section-title"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Section Title
              </label>

              <input
                id="section-title"
                type="text"
                value={section.title}
                onChange={(e) =>
                  setSection({
                    ...section,
                    title: e.target.value,
                  })
                }
                placeholder="e.g. Getting Started & JSX Basics"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            {/* Course */}
            <div>
              <label
                htmlFor="course"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Course
              </label>

              <select
                id="course"
                value={section.course}
                onChange={handleCourseChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
                required
              >
                <option value="">Select Course</option>

                {courses.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Section Order */}
          <div>
            <label
              htmlFor="section-order"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Section Order
            </label>

            <input
              id="section-order"
              type="number"
              min="1"
              value={section.order}
              onChange={(e) =>
                setSection({
                  ...section,
                  order: e.target.value,
                })
              }
              placeholder="e.g. 1"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button type="submit" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl">
              {editId ? "Update Section" : "Save Section"}
            </button>
          </div>

        </form>
      </div>

      {/* Sections List */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">

        <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Sections (
            {courses.find((item) => item._id === selectedCourse)?.title ||
              "Select a Course"}
            )
          </h2>

          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
            {sections.length} Sections
          </span>
        </div>

        <div className="divide-y divide-slate-100">

          {sections.map((item, index) => (
            <div
              key={item._id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">

                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 font-extrabold text-sm flex items-center justify-center">
                  {item.order || index + 1}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Section {item.order}: {item.title}
                  </h3>

                  <p className="text-xs text-slate-500">
                    Section Order: {item.order}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="p-1.5 cursor-pointer border border-slate-200 rounded-lg text-slate-600 hover:text-blue-600"
                >
                  <Pencil className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="p-1.5 cursor-pointer border border-slate-200 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

              </div>
            </div>
          ))}

          {sections.length === 0 && (
            <p className="p-5 text-center text-sm text-slate-500">
              {selectedCourse
                ? "No sections found for this course. Create a section above."
                : "Please select a course to view its sections."}
            </p>
          )}

        </div>
      </div>
    </div>
  );
}
