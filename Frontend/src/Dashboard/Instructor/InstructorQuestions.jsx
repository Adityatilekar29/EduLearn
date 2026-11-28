
import React, { useEffect, useState } from "react";
import {
  FileQuestion,
  PlusCircle,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import AuthUser from "../../Auth/AuthUser";
import toast from "react-hot-toast";

export default function InstructorQuestions() {
  const { http } = AuthUser();

  const [courses, setCourses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedQuiz, setSelectedQuiz] = useState("");
  const [editId, setEditId] = useState(null);

  const initialData = {
    quiz: "",
    question: "",
    options: ["", "", "", ""],
    correctAnswer: "",
    marks: 1,
    order: 1,
  };

  const [questionData, setQuestionData] = useState(initialData);

  // Get Instructor Courses
  useEffect(() => {
    const getCourses = async () => {
      try {
        const res = await http.get("/courses/my-courses");
        const courseList = res.data.courses || [];

        setCourses(courseList);

        if (courseList.length > 0) {
          setSelectedCourse(courseList[0]._id);
          await getQuizzes(courseList[0]._id);
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
        toast.error("Courses fetch failed");
      }
    };

    getCourses();
  }, []);

  // Get Quizzes By Course
  const getQuizzes = async (courseId) => {
    if (!courseId) {
      setQuizzes([]);
      setQuestions([]);
      setSelectedQuiz("");
      return;
    }

    try {
      const res = await http.get(`/quizzes/course/${courseId}`);
      const quizList = res.data.quizzes || [];

      setQuizzes(quizList);

      if (quizList.length > 0) {
        setSelectedQuiz(quizList[0]._id);
        setQuestionData((prev) => ({
          ...prev,
          quiz: quizList[0]._id,
        }));

        await getQuestions(quizList[0]._id);
      } else {
        setSelectedQuiz("");
        setQuestions([]);
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error("Quizzes fetch failed");
    }
  };

  // Get Questions By Quiz
  const getQuestions = async (quizId) => {
    if (!quizId) {
      setQuestions([]);
      return;
    }

    try {
      const res = await http.get(`/question/quiz/${quizId}`);
      setQuestions(res.data.questions || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error("Questions fetch failed");
    }
  };

  // Course Change
  const handleCourseChange = async (e) => {
    const courseId = e.target.value;

    setSelectedCourse(courseId);
    setSelectedQuiz("");
    setQuestions([]);
    setEditId(null);
    setQuestionData({
      ...initialData,
      quiz: "",
    });

    await getQuizzes(courseId);
  };

  // Quiz Change
  const handleQuizChange = async (e) => {
    const quizId = e.target.value;

    setSelectedQuiz(quizId);
    setEditId(null);

    setQuestionData({
      ...initialData,
      quiz: quizId,
    });

    await getQuestions(quizId);
  };

  // Update Option
  const handleOptionChange = (index, value) => {
    const updatedOptions = [...questionData.options];
    updatedOptions[index] = value;

    setQuestionData({
      ...questionData,
      options: updatedOptions,
      correctAnswer: updatedOptions.includes(questionData.correctAnswer)
        ? questionData.correctAnswer
        : "",
    });
  };

  // Create / Update Question
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!questionData.quiz) {
      toast.error("Please select a quiz");
      return;
    }

    if (
      questionData.options.some((option) => !option.trim())
    ) {
      toast.error("Please fill all four options");
      return;
    }

    const trimmedOptions = questionData.options.map((option) =>
      option.trim()
    );

    if (new Set(trimmedOptions).size !== 4) {
      toast.error("All four options must be different");
      return;
    }

    if (!trimmedOptions.includes(questionData.correctAnswer)) {
      toast.error("Please select the correct answer");
      return;
    }

    if (Number(questionData.marks) <= 0) {
      toast.error("Marks must be greater than zero");
      return;
    }

    try {
      const payload = {
        quiz: questionData.quiz,
        question: questionData.question.trim(),
        options: trimmedOptions,
        correctAnswer: questionData.correctAnswer,
        marks: Number(questionData.marks),
        order: Number(questionData.order),
      };

      if (editId) {
        await http.put(`/update/question/${editId}`, payload);
        toast.success("Question updated successfully!");
      } else {
        await http.post("/create/question", payload);
        toast.success("Question added successfully!");
      }

      const quizId = questionData.quiz;

      setEditId(null);
      setQuestionData({
        ...initialData,
        quiz: quizId,
        order: questions.length + 2,
      });

      await getQuestions(quizId);
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Question operation failed"
      );
    }
  };

  // Edit Question
  const handleEdit = (item) => {
    setEditId(item._id);

    setQuestionData({
      quiz: item.quiz?._id || item.quiz || selectedQuiz,
      question: item.question || "",
      options: item.options || ["", "", "", ""],
      correctAnswer: item.correctAnswer || "",
      marks: item.marks ?? 1,
      order: item.order ?? 1,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cancel Edit
  const handleCancel = () => {
    setEditId(null);

    setQuestionData({
      ...initialData,
      quiz: selectedQuiz,
      order: questions.length + 1,
    });
  };

  // Delete Question
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }

    try {
      await http.delete(`/delete/question/${id}`);
      toast.success("Question deleted successfully!");
      await getQuestions(selectedQuiz);
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Question delete failed"
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Quiz Questions
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Add and configure multiple-choice assessment questions
          </p>
        </div>
      </div>

      {/* Question Form */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            {editId ? "Edit Question" : "Add New Question"}
          </h2>

          {editId && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-600"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Course and Quiz */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Course
              </label>

              <select
                value={selectedCourse}
                onChange={handleCourseChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
              >
                <option value="">Select Course</option>
                {courses.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Quiz
              </label>

              <select
                value={selectedQuiz}
                onChange={handleQuizChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
              >
                <option value="">Select Quiz</option>
                {quizzes.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Question */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">
              Question
            </label>

            <textarea
              rows="3"
              value={questionData.question}
              onChange={(e) =>
                setQuestionData({
                  ...questionData,
                  question: e.target.value,
                })
              }
              placeholder="e.g. Which HTTP method is commonly used to update a resource?"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {questionData.options.map((option, index) => (
              <div key={index} className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Option {String.fromCharCode(65 + index)}
                </label>

                <input
                  type="text"
                  value={option}
                  onChange={(e) =>
                    handleOptionChange(index, e.target.value)
                  }
                  placeholder={`Enter option ${String.fromCharCode(65 + index)}`}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            ))}
          </div>

          {/* Correct Answer, Marks and Order */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Correct Answer
              </label>

              <select
                value={questionData.correctAnswer}
                onChange={(e) =>
                  setQuestionData({
                    ...questionData,
                    correctAnswer: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
              >
                <option value="">Select Correct Answer</option>

                {questionData.options.map((option, index) => (
                  <option
                    key={index}
                    value={option}
                    disabled={!option.trim()}
                  >
                    {`Option ${String.fromCharCode(65 + index)}${option.trim() ? ` - ${option}` : ""
                      }`}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Marks
              </label>

              <input
                type="number"
                min="1"
                value={questionData.marks}
                onChange={(e) =>
                  setQuestionData({
                    ...questionData,
                    marks: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Question Order
              </label>

              <input
                type="number"
                min="1"
                value={questionData.order}
                onChange={(e) =>
                  setQuestionData({
                    ...questionData,
                    order: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={!selectedQuiz}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              {editId ? "Update Question" : "Add Question"}
            </button>
          </div>
        </form>
      </div>

      {/* Questions List */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Questions List
          </h2>

          <span className="text-xs font-semibold text-slate-500">
            {questions.length} Questions
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {questions.map((item, index) => (
            <div
              key={item._id}
              className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-3 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-xs font-bold">
                    Question {item.order || index + 1}
                  </span>

                  <span className="text-xs text-slate-500">
                    {item.marks} Marks
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">
                  {item.question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.options?.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className={`text-xs p-2.5 rounded-lg border ${option === item.correctAnswer
                          ? "bg-green-50 border-green-200 text-green-800 font-semibold"
                          : "bg-slate-50 border-slate-100 text-slate-600"
                        }`}
                    >
                      {String.fromCharCode(65 + optionIndex)}. {option}
                      {option === item.correctAnswer ? " ✓" : ""}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 self-start">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  title="Edit Question"
                  className="p-1.5 border border-slate-200 rounded-lg text-slate-600 hover:text-blue-600"
                >
                  <Pencil className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  title="Delete Question"
                  className="p-1.5 border border-slate-200 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {questions.length === 0 && (
            <div className="p-8 text-center">
              <FileQuestion className="w-8 h-8 text-slate-300 mx-auto mb-2" />

              <p className="text-sm font-semibold text-slate-600">
                No questions found
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Select a quiz and add your first question.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
