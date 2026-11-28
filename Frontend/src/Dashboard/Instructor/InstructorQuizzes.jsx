
import React, { useEffect, useState } from "react";
import {
  PlusCircle,
  Pencil,
  Trash2,
  X,
  HelpCircle,
} from "lucide-react";
import AuthUser from "../../Auth/AuthUser";
import toast from "react-hot-toast";

export default function InstructorQuizzes() {
  const { http } = AuthUser();

  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [editId, setEditId] = useState(null);

  const initialQuizData = {
    title: "",
    course: "",
    section: "",
    description: "",
    passingMarks: 40,
    totalMarks: 100,
    duration: 30,
    status: "active",
  };

  const [quizData, setQuizData] = useState(initialQuizData);

  // Get Instructor Courses
  useEffect(() => {
    const getCourses = async () => {
      try {
        const res = await http.get("/courses/my-courses");
        const courseList = res.data.courses || [];

        setCourses(courseList);

        if (courseList.length > 0) {
          const firstCourseId = courseList[0]._id;

          setSelectedCourse(firstCourseId);

          await getSections(firstCourseId);
          await getQuizzes(firstCourseId);
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
        toast.error("Courses fetch failed");
      }
    };

    getCourses();
  }, []);

  // Get Sections By Course
  const getSections = async (courseId) => {
    if (!courseId) {
      setSections([]);
      return;
    }

    try {
      const res = await http.get(`/section/course/${courseId}`);
      setSections(res.data.sections || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setSections([]);
      toast.error("Sections fetch failed");
    }
  };

  // Get Quizzes By Course
  const getQuizzes = async (courseId) => {
    if (!courseId) {
      setQuizzes([]);
      return;
    }

    try {
      const res = await http.get(`/quizzes/course/${courseId}`);
      setQuizzes(res.data.quizzes || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setQuizzes([]);
      toast.error("Quizzes fetch failed");
    }
  };

  // Course Selection
  const handleCourseChange = async (e) => {
    const courseId = e.target.value;

    setSelectedCourse(courseId);
    setSections([]);
    setQuizzes([]);

    if (editId) {
      setEditId(null);
      setQuizData(initialQuizData);
    } else {
      setQuizData({
        ...initialQuizData,
        course: courseId,
      });
    }

    if (courseId) {
      await getSections(courseId);
      await getQuizzes(courseId);
    }
  };

  // Create / Update Quiz
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(quizData.passingMarks) > Number(quizData.totalMarks)) {
      toast.error("Passing marks cannot exceed total marks");
      return;
    }

    if (
      Number(quizData.passingMarks) < 0 ||
      Number(quizData.totalMarks) <= 0 ||
      Number(quizData.duration) <= 0
    ) {
      toast.error("Please enter valid marks and duration");
      return;
    }

    console.log("Quiz Data:", quizData);

    if (!quizData.title || !quizData.course || !quizData.section) {
      toast.error("Please fill title, course and section");
      return;
    }

    try {
      const payload = {
        ...quizData,
        passingMarks: Number(quizData.passingMarks),
        totalMarks: Number(quizData.totalMarks),
        duration: Number(quizData.duration),
      };

      if (editId) {
        await http.put(`/quiz/update/${editId}`, payload);
        toast.success("Quiz updated successfully!");
      } else {
        await http.post("/create/quiz", payload);
        toast.success("Quiz created successfully!");
      }

      const courseId = quizData.course;

      setEditId(null);
      setQuizData({
        ...initialQuizData,
        course: courseId,
      });

      setSelectedCourse(courseId);

      await getSections(courseId);
      await getQuizzes(courseId);
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Quiz operation failed"
      );
    }
  };

  // Edit Quiz
  const handleEdit = async (item) => {
    const courseId = item.course?._id || item.course;
    const sectionId = item.section?._id || item.section;

    setEditId(item._id);
    setSelectedCourse(courseId);

    setQuizData({
      title: item.title || "",
      course: courseId || "",
      section: sectionId || "",
      description: item.description || "",
      passingMarks: item.passingMarks ?? 40,
      totalMarks: item.totalMarks ?? 100,
      duration: item.duration ?? 30,
      status: item.status || "active",
    });

    await getSections(courseId);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cancel Edit
  const handleCancel = () => {
    setEditId(null);
    setQuizData({
      ...initialQuizData,
      course: selectedCourse,
    });
  };

  // Delete Quiz
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) {
      return;
    }

    try {
      await http.delete(`/quiz/delete/${id}`);

      toast.success("Quiz deleted successfully!");
      await getQuizzes(selectedCourse);
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Quiz delete failed"
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Course Quizzes
          </h1>

          <p className="text-xs text-slate-500 mt-1">
            Build and assess quizzes to test student comprehension
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            document.getElementById("quiz-title")?.focus()
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create New Quiz</span>
        </button>
      </div>

      {/* Quiz Form */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            {editId ? "Edit Quiz" : "Add New Quiz"}
          </h2>

          {editId && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-600"
            >
              <X className="w-4 h-4" />
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Quiz Title */}
            <div className="sm:col-span-2 lg:col-span-1 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Quiz Title
              </label>

              <input
                id="quiz-title"
                type="text"
                value={quizData.title}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    title: e.target.value,
                  })
                }
                placeholder="e.g. React JSX & Virtual DOM Quiz"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Course */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Course
              </label>

              <select
                value={quizData.course}
                onChange={(e) => {
                  const courseId = e.target.value;

                  setSelectedCourse(courseId);

                  setQuizData((prev) => ({
                    ...prev,
                    course: courseId,
                    section: "",
                  }));

                  setSections([]);
                  setQuizzes([]);
                  setEditId(null);

                  getSections(courseId);
                  getQuizzes(courseId);
                }}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
                value={quizData.section}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    section: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="">Select Section</option>

                {sections.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Passing Marks */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Passing Marks
              </label>

              <input
                type="number"
                min="0"
                value={quizData.passingMarks}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    passingMarks: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Total Marks */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Total Marks
              </label>

              <input
                type="number"
                min="1"
                value={quizData.totalMarks}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    totalMarks: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Duration (Minutes)
              </label>

              <input
                type="number"
                min="1"
                value={quizData.duration}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    duration: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Status
              </label>

              <select
                value={quizData.status}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    status: e.target.value,
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {/* Description */}
            <div className="sm:col-span-2 lg:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Description
              </label>

              <textarea
                rows="3"
                value={quizData.description}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    description: e.target.value,
                  })
                }
                placeholder="Describe what this quiz covers..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 cursor-pointer py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
            >
              {editId ? "Update Quiz" : "Create Quiz"}
            </button>
          </div>
        </form>
      </div>

      {/* Quiz List */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Course Quizzes
          </h2>

          <div className="flex items-center gap-3">
            <select
              value={selectedCourse}
              onChange={handleCourseChange}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700"
            >
              <option value="">Select Course</option>

              {courses.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.title}
                </option>
              ))}
            </select>

            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              {quizzes.length} Quizzes
            </span>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {quizzes.map((item) => (
            <div
              key={item._id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[11px] font-bold">
                    {courses.find(
                      (course) =>
                        course._id ===
                        (item.course?._id || item.course)
                    )?.title || item.course?.title || "Course"}
                  </span>

                  <span className="text-xs text-slate-400">
                    {item.section?.title || "Section"}
                  </span>

                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${item.status === "active"
                      ? "bg-green-50 text-green-700"
                      : "bg-slate-100 text-slate-600"
                      }`}
                  >
                    {item.status || "active"}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">
                  {item.title}
                </h3>

                {item.description && (
                  <p className="text-xs text-slate-500">
                    {item.description}
                  </p>
                )}

                <p className="text-xs text-slate-500">
                  Passing: {item.passingMarks} / {item.totalMarks}
                  {" • "}
                  Duration: {item.duration} mins
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  title="Edit Quiz"
                  className="p-1.5 cursor-pointer border border-slate-200 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50"
                >
                  <Pencil className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  title="Delete Quiz"
                  className="p-1.5 cursor-pointer border border-slate-200 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {quizzes.length === 0 && (
            <div className="p-8 text-center">
              <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />

              <p className="text-sm font-semibold text-slate-600">
                No quizzes found
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Select a course or create a new quiz.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
