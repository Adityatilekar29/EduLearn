
import React, { useEffect, useState } from "react";
import {
  HelpCircle,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Award,
  CheckCircle2,
  XCircle,
  Trophy,
  Sparkles,
  ArrowRight,
  Check,
  RotateCcw,
} from "lucide-react";
import AuthUser from "../../Auth/AuthUser";

export default function StudentQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { http } = AuthUser();

  // Fetch all active quizzes
  const getQuizzes = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login to view quizzes.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await http.get("/quizzes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Quizzes fetched successfully:", res.data.quizzes);
      setQuizzes(res.data.quizzes || []);
    } catch (error) {
      console.error(
        "Failed to fetch quizzes:",
        error.response?.data || error.message
      );

      setError(error.response?.data?.message || "Failed to load quizzes.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch questions and start the selected quiz
  const startQuiz = async (quiz) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login to start the quiz.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);
      setAnswers({});

      const res = await http.get(
        `/question/quiz/${quiz._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const questionList = res.data.questions || [];

      if (questionList.length === 0) {
        setError("No questions are available for this quiz.");
        return;
      }

      setSelectedQuiz(quiz);
      setQuestions(questionList);

      console.log("Quiz started successfully:", quiz.title);
      console.log("Questions fetched successfully:", questionList);
    } catch (error) {
      console.error(
        "Failed to start quiz:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message || "Failed to load quiz questions."
      );
    } finally {
      setLoading(false);
    }
  };

  // Select an answer
  const selectAnswer = (questionId, answer) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionId]: answer,
    }));
  };

  // Submit the quiz
  const submitQuiz = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login to submit the quiz.");
      return;
    }

    if (!selectedQuiz || questions.length === 0) {
      setError("Please start a quiz before submitting.");
      return;
    }

    const unansweredQuestions = questions.filter(
      (question) => !answers[question._id]
    );

    if (unansweredQuestions.length > 0) {
      const confirmed = window.confirm(
        `You have ${unansweredQuestions.length} unanswered question(s). Do you want to submit the quiz?`
      );

      if (!confirmed) {
        return;
      }
    }

    try {
      setLoading(true);
      setError("");

      const res = await http.post(
        "/quizResult/submit",
        {
          quiz: selectedQuiz._id,
          answers: questions.map((question) => ({
            question: question._id,
            selectedAnswer: answers[question._id] || "",
          })),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(res.data.result);

      console.log("Quiz submitted successfully:", res.data.result);
    } catch (error) {
      console.error(
        "Failed to submit quiz:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message || "Failed to submit the quiz."
      );
    } finally {
      setLoading(false);
    }
  };

  // Return to the quiz list
  const backToQuizzes = () => {
    setSelectedQuiz(null);
    setQuestions([]);
    setAnswers({});
    setResult(null);
    setError("");
  };

  useEffect(() => {
    getQuizzes();
  }, []);

  const answeredCount = Object.keys(answers).length;
  const progressPercent =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Assessments</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Quizzes
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Test your knowledge, reinforce your learning, and track your progress.
          </p>
        </div>

        {selectedQuiz && (
          <button
            type="button"
            onClick={backToQuizzes}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-xs transition-colors self-start sm:self-center"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500" />
            <span>Back to Quizzes</span>
          </button>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-start gap-3 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-rose-900">Notice</p>
            <p className="text-xs sm:text-sm text-rose-700 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center shadow-xs">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-600 mb-4 animate-spin">
            <RotateCcw className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-800">Please wait...</h4>
          <p className="text-xs text-slate-500 mt-1">
            Loading assessment details and questions
          </p>
        </div>
      )}

      {/* QUIZ LIST VIEW */}
      {!selectedQuiz && !loading && (
        <>
          {quizzes.length === 0 ? (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center shadow-xs">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center mb-4">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                No Quizzes Available
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mt-1">
                There are currently no active quizzes assigned to your enrolled courses.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {quizzes.map((quiz) => (
                <div
                  key={quiz._id}
                  className="group bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4 hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    {/* Badge & Icon Header */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                        {quiz.status || "Active"}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <HelpCircle className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Quiz Title & Description */}
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                        {quiz.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                        {quiz.description || "Test your course knowledge and evaluate understanding."}
                      </p>
                    </div>

                    {/* Course Pill */}
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-medium">
                      <BookOpen className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="truncate">
                        {quiz.course?.title || "Enrolled Course"}
                      </span>
                    </div>

                    {/* Quiz Stats Row */}
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{quiz.duration || 30} mins</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        <span>{quiz.totalMarks || 100} Marks</span>
                      </div>
                    </div>
                  </div>

                  {/* Start Quiz CTA */}
                  <button
                    type="button"
                    onClick={() => startQuiz(quiz)}
                    disabled={loading}
                    className="w-full py-2.5 px-4 rounded-xl font-bold text-xs tracking-wide bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-xs shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>Start Quiz</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* SELECTED QUIZ QUESTIONNAIRE VIEW */}
      {selectedQuiz && !result && (
        <div className="space-y-6">
          {/* Quiz Top Status & Progress Bar */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                  Active Assessment
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
                  {selectedQuiz.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Read each question carefully and pick the correct option.
                </p>
              </div>

              <div className="flex sm:flex-col items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                <span className="text-xs text-slate-500 font-medium">Answered</span>
                <span className="text-base sm:text-lg font-bold text-slate-800">
                  <span className="text-blue-600">{answeredCount}</span> / {questions.length}
                </span>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                <span>Progress</span>
                <span>{progressPercent}% completed</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-4">
            {questions.map((question, index) => {
              const isAnswered = Boolean(answers[question._id]);

              return (
                <div
                  key={question._id}
                  className={`bg-white border rounded-2xl p-5 sm:p-6 shadow-xs transition-all ${isAnswered ? "border-slate-200" : "border-slate-200/90"
                    }`}
                >
                  {/* Question Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-bold bg-blue-600 text-white">
                        {index + 1}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        Question {index + 1} of {questions.length}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {question.marks || 1} {question.marks === 1 ? "Mark" : "Marks"}
                    </span>
                  </div>

                  {/* Question Text */}
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug mb-4">
                    {question.question}
                  </h3>

                  {/* Options List */}
                  <div className="space-y-2.5">
                    {question.options?.map((option, optionIndex) => {
                      const optionText =
                        typeof option === "string"
                          ? option
                          : option.text ?? option.label ?? option.value ?? "";

                      const isSelected = answers[question._id] === optionText;
                      const optionLetters = ["A", "B", "C", "D", "E", "F"];

                      return (
                        <label
                          key={`${question._id}-${optionIndex}`}
                          htmlFor={`question-${question._id}-option-${optionIndex}`}
                          onClick={() => selectAnswer(question._id, optionText)}
                          className={`w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${isSelected
                            ? "bg-blue-50/70 border-blue-600 text-blue-950 ring-1 ring-blue-500/20 shadow-xs"
                            : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700"
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            {/* Letter tag */}
                            <span
                              className={`w-6 h-6 rounded-lg text-[11px] font-bold flex items-center justify-center shrink-0 transition-colors ${isSelected
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-500"
                                }`}
                            >
                              {optionLetters[optionIndex] || optionIndex + 1}
                            </span>

                            <span>{optionText}</span>
                          </div>

                          {/* Custom Radio Circle */}
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-all ${isSelected
                              ? "border-blue-600 bg-blue-600"
                              : "border-slate-300 bg-white"
                              }`}
                          >
                            {isSelected && (
                              <div className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </div>

                          <input
                            type="radio"
                            id={`question-${question._id}-option-${optionIndex}`}
                            name={`question-${question._id}`}
                            value={optionText}
                            checked={isSelected}
                            onChange={() => selectAnswer(question._id, optionText)}
                            className="sr-only"
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky/Bottom Submission Action Bar */}
          <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                <Check className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800">
                  {answeredCount} of {questions.length} Questions Answered
                </p>
                <p className="text-xs text-slate-400">
                  {questions.length - answeredCount === 0
                    ? "All questions completed. Ready to submit!"
                    : `${questions.length - answeredCount} question(s) left to answer.`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={submitQuiz}
              disabled={loading}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-xs shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{loading ? "Submitting..." : "Submit Quiz"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* QUIZ RESULT VIEW */}
      {result && (
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs max-w-2xl mx-auto text-center space-y-8">
          {/* Result Icon & Heading */}
          <div className="space-y-3">
            <div
              className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-lg ${result.status === "passed"
                ? "bg-emerald-50 text-emerald-600 shadow-emerald-500/10 border border-emerald-200"
                : "bg-blue-50 text-blue-600 shadow-blue-500/10 border border-blue-200"
                }`}
            >
              {result.status === "passed" ? (
                <Trophy className="w-10 h-10 text-emerald-600" />
              ) : (
                <CheckCircle2 className="w-10 h-10 text-blue-600" />
              )}
            </div>

            <div>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${result.status === "passed"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}
              >
                {result.status === "passed" ? "Quiz Passed" : result.status || "Completed"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Assessment Results
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                Great job! You have completed the quiz. Here is your score breakdown:
              </p>
            </div>
          </div>

          {/* Metrics Score Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Score
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                {result.score ?? 0}
                <span className="text-xs font-normal text-slate-400 ml-1">
                  / {result.totalMarks ?? 0}
                </span>
              </h3>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Percentage
              </span>
              <h3 className="text-2xl font-extrabold text-blue-600 mt-1">
                {Number(result.percentage ?? 0).toFixed(1)}%
              </h3>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Outcome
              </span>
              <h3r
                className={`text-2xl font-extrabold mt-1 capitalize ${result.status === "passed" ? "text-emerald-600" : "text-amber-600"
                  }`}
              >
                {result.status || "Completed"}
              </h3r>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={backToQuizzes}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-xs shadow-blue-500/25 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Back to All Quizzes</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}