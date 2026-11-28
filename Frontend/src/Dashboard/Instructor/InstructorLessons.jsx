
import React, { useEffect, useState } from 'react';
import { PlusCircle, Pencil, Trash2 } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';
import toast from 'react-hot-toast';

export default function InstructorLessons() {
  const { http } = AuthUser();

  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [editId, setEditId] = useState(null);

  const [lessonData, setLessonData] = useState({
    title: "",
    course: "",
    section: "",
    description: "",
    videoUrl: "",
    videoDuration: "",
    resourceUrl: "",
    isPreview: false,
    order: "",
  });




  // Get Courses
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

      console.log("Sections:", res.data.sections);

      setSections(res.data.sections || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error("Sections fetch failed");
    }
  };

  // Get Lessons
  const getLessons = async () => {
    try {
      const res = await http.get("/lesson/get");
      setLessons(res.data.lessons || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getLessons();
  }, []);

  // Create Lesson
  const createLesson = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await http.put(`/lesson/update/${editId}`, {
          ...lessonData,
          order: Number(lessonData.order),
          videoDuration: Number(lessonData.videoDuration),
        });

        toast.success("Lesson Updated Successfully!");
        setEditId(null);
      } else {
        await http.post("/lesson/create", {
          ...lessonData,
          order: Number(lessonData.order),
          videoDuration: Number(lessonData.videoDuration),
        });

        toast.success("Lesson Created Successfully!");
      }

      await getLessons();

      setLessonData({
        title: "",
        course: "",
        section: "",
        description: "",
        videoUrl: "",
        videoDuration: "",
        resourceUrl: "",
        isPreview: false,
        order: "",
      });

      setSections([]);
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Operation Failed!");
    }
  };

  const handleEdit = (item) => {
    setEditId(item._id);

    setLessonData({
      title: item.title || "",
      course: item.course?._id || item.course || "",
      section: item.section?._id || item.section || "",
      description: item.description || "",
      videoUrl: item.videoUrl || "",
      videoDuration: item.videoDuration || "",
      resourceUrl: item.resourceUrl || "",
      isPreview: item.isPreview || false,
      order: item.order || "",
    });

    const courseId = item.course?._id || item.course;
    getSections(courseId);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lesson?")) {
      return;
    }

    try {
      await http.delete(`/lesson/delete/${id}`);

      toast.success("Lesson Deleted Successfully!");

      await getLessons();
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Error:", error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Delete Failed!"
      );
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Lessons
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Create, edit, and organize individual video lessons
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            document.getElementById("lesson-title")?.focus()
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          Add New Lesson
        </button>
      </div>

      {/* Lesson Form */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
          Quick Add Lesson
        </h2>

        <form onSubmit={createLesson} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Lesson Title
              </label>
              <input
                id="lesson-title"
                type="text"
                value={lessonData.title}
                onChange={(e) =>
                  setLessonData({ ...lessonData, title: e.target.value })
                }
                placeholder="e.g. Introduction to Node.js"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Course */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Course
              </label>
              <select
                value={lessonData.course}
                onChange={(e) => {
                  const courseId = e.target.value;

                  setLessonData({
                    ...lessonData,
                    course: courseId,
                    section: "",
                  });

                  getSections(courseId);
                }}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              >
                <option value="">Select Course</option>
                {courses.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Section */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Section
              </label>
              <select
                value={lessonData.section}
                onChange={(e) =>
                  setLessonData({
                    ...lessonData,
                    section: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              >
                <option value="">Select Section</option>

                {sections.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min="1"
                value={lessonData.videoDuration}
                onChange={(e) =>
                  setLessonData({
                    ...lessonData,
                    videoDuration: e.target.value,
                  })
                }
                placeholder="e.g. 15"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Video URL */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Video URL
              </label>
              <input
                type="url"
                value={lessonData.videoUrl}
                onChange={(e) =>
                  setLessonData({
                    ...lessonData,
                    videoUrl: e.target.value,
                  })
                }
                placeholder="https://example.com/lesson.mp4"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Description
              </label>
              <textarea
                rows="3"
                value={lessonData.description}
                onChange={(e) =>
                  setLessonData({
                    ...lessonData,
                    description: e.target.value,
                  })
                }
                placeholder="Summary of this lesson..."
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Resource URL */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Resource URL (Optional)
              </label>
              <input
                type="url"
                value={lessonData.resourceUrl}
                onChange={(e) =>
                  setLessonData({
                    ...lessonData,
                    resourceUrl: e.target.value,
                  })
                }
                placeholder="https://example.com/notes.pdf"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Order */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Lesson Order
              </label>
              <input
                type="number"
                min="1"
                value={lessonData.order}
                onChange={(e) =>
                  setLessonData({ ...lessonData, order: e.target.value })
                }
                placeholder="e.g. 1"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Preview */}
            <div className="flex items-center gap-2 pt-6">
              <input
                id="preview"
                type="checkbox"
                checked={lessonData.isPreview}
                onChange={(e) =>
                  setLessonData({
                    ...lessonData,
                    isPreview: e.target.checked,
                  })
                }
              />
              <label htmlFor="preview" className="text-sm text-slate-700">
                Free Preview Lesson
              </label>
            </div>

          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl"
            >
              {editId ? "Update Lesson" : "Save Lesson"}
            </button>
          </div>
        </form>
      </div>

      {/* Lessons List */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Uploaded Lessons
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {lessons.length} Lessons
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {lessons.map((item) => (
            <div
              key={item._id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-xs font-bold">
                    {item.title}
                  </span>
                  <span className="text-xs text-slate-400">
                    {item.section?.title || item.section}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">
                  {item.description}
                </h3>

                <p className="text-xs text-slate-500">
                  Duration: {item.videoDuration} mins
                  {item.videoUrl ? " • Video Ready" : ""}
                </p>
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

          {lessons.length === 0 && (
            <p className="p-5 text-center text-sm text-slate-500">
              No lessons found. Create a lesson above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
