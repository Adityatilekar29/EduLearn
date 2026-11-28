import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Circle, PlayCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';
import { IMG_URL } from '../../Helper/url_helper';

// Video link ओळखून player चा प्रकार ठरवणे
const getVideo = (url) => {
  if (!url) return null;

  // YouTube: watch?v=ID, youtu.be/ID, embed/ID, shorts/ID
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  if (yt) {
    return { type: 'iframe', src: `https://www.youtube.com/embed/${yt[1]}` };
  }

  // Vimeo
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) {
    return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}` };
  }

  // http नसेल तर आपल्या server वरची फाईल समज
  if (!/^https?:\/\//i.test(url)) {
    return { type: 'video', src: `${IMG_URL}/${url}` };
  }

  // साधी mp4 वगैरे link
  return { type: 'video', src: url };
};

export default function StudentLearn() {
  const { courseId } = useParams();
  const { http } = AuthUser();

  const [course, setCourse] = useState(null);
  const [completedIds, setCompletedIds] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // 1. Course चे sections आणि lessons आणणे
  const getContent = async () => {
    try {
      const res = await http.get(`/courses/learn/${courseId}`);
      const data = res.data.course;

      setCourse(data);
      setCompletedIds(data.completedLessonIds || []);

      // सगळे lessons एका रांगेत
      const all = data.sections.flatMap((section) => section.lessons);

      // पहिला न पूर्ण केलेला lesson निवड, नसेल तर पहिला
      const firstPending = all.find(
        (lesson) => !data.completedLessonIds.includes(lesson._id)
      );

      setCurrentLesson(firstPending || all[0] || null);
    } catch (err) {
      setError(err.response?.data?.message || 'Course load झाला नाही');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getContent();
  }, [courseId]);

  if (loading) {
    return <div className="p-10 text-center text-slate-500">Loading course...</div>;
  }

  if (error || !course) {
    return (
      <div className="p-10 text-center space-y-3">
        <p className="text-slate-600">{error || 'Course सापडला नाही'}</p>
        <Link to="/student/courses" className="text-blue-600 font-bold text-sm">
          ← Back to My Courses
        </Link>
      </div>
    );
  }

  // ---- सगळे lessons, आकडे ----
  const allLessons = course.sections.flatMap((section) => section.lessons);
  const total = allLessons.length;
  const done = allLessons.filter((lesson) => completedIds.includes(lesson._id)).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const currentIndex = allLessons.findIndex((lesson) => lesson._id === currentLesson?._id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < total - 1 ? allLessons[currentIndex + 1] : null;

  const isCurrentDone = currentLesson && completedIds.includes(currentLesson._id);
  const video = getVideo(currentLesson?.videoUrl);

  // 2. Lesson पूर्ण म्हणून नोंदवणे
  const handleComplete = async () => {
    if (!currentLesson || isCurrentDone) return;

    try {
      setSaving(true);

      await http.post('/progress/complete', {
        course: courseId,
        lesson: currentLesson._id
      });

      setCompletedIds([...completedIds, currentLesson._id]);
      toast.success('Lesson पूर्ण झाला');

      // पुढचा lesson आपोआप उघडणे
      if (nextLesson) setCurrentLesson(nextLesson);
    } catch (err) {
      const message = err.response?.data?.message || 'Error';

      // आधीच पूर्ण असेल तर फक्त tick दाखव
      if (message === 'Lesson already completed') {
        setCompletedIds([...completedIds, currentLesson._id]);
      } else {
        toast.error(message);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* वरचा भाग: परत जा, नाव, progress */}
      <div className="space-y-3">
        <Link
          to="/student/courses"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          My Courses
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {course.title}
            </h1>
            {course.instructor?.name && (
              <p className="text-xs text-slate-500 mt-1">By {course.instructor.name}</p>
            )}
          </div>

          <div className="w-full sm:w-64">
            <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
              <span>{done} / {total} lessons</span>
              <span className="text-blue-600">{percent}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {total === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
          Instructor ने अजून lessons जोडलेले नाहीत.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* डावीकडे: Video player */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-slate-900 rounded-2xl overflow-hidden aspect-video">
              {video ? (
                video.type === 'iframe' ? (
                  <iframe
                    key={currentLesson._id}
                    src={video.src}
                    title={currentLesson.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={currentLesson._id}
                    src={video.src}
                    controls
                    className="w-full h-full"
                  />
                )
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                  या lesson साठी video जोडलेला नाही
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{currentLesson.title}</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {currentLesson.videoDuration} min
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleComplete}
                  disabled={saving || isCurrentDone}
                  className={`px-4 py-2.5 text-xs font-bold rounded-xl shrink-0 ${
                    isCurrentDone
                      ? 'bg-emerald-50 text-emerald-700 cursor-default'
                      : 'bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60'
                  }`}
                >
                  {isCurrentDone ? '✓ Completed' : saving ? 'Saving...' : 'Mark as Complete'}
                </button>
              </div>

              {currentLesson.description && (
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {currentLesson.description}
                </p>
              )}

              {currentLesson.resourceUrl && (
                <a
                  href={currentLesson.resourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-xs font-bold text-blue-600 hover:underline"
                >
                  📎 Download resource
                </a>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  type="button"
                  disabled={!prevLesson}
                  onClick={() => setCurrentLesson(prevLesson)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous
                </button>

                <button
                  type="button"
                  disabled={!nextLesson}
                  onClick={() => setCurrentLesson(nextLesson)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40"
                >
                  Next <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* उजवीकडे: Sections आणि lessons ची यादी */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 text-sm font-extrabold text-slate-900">
              Course Content
            </div>

            <div className="max-h-[70vh] overflow-y-auto">
              {course.sections.map((section, sectionIndex) => (
                <div key={section._id}>
                  <div className="px-4 py-2.5 bg-slate-50 text-xs font-bold text-slate-700">
                    Section {sectionIndex + 1}: {section.title}
                  </div>

                  {section.lessons.map((lesson) => {
                    const isDone = completedIds.includes(lesson._id);
                    const isActive = lesson._id === currentLesson?._id;

                    return (
                      <button
                        key={lesson._id}
                        type="button"
                        onClick={() => setCurrentLesson(lesson)}
                        className={`w-full flex items-start gap-2.5 px-4 py-3 text-left text-xs border-b border-slate-100 ${
                          isActive ? 'bg-blue-50' : 'hover:bg-slate-50'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : isActive ? (
                          <PlayCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                        )}

                        <span className="flex-1">
                          <span
                            className={`block font-semibold ${
                              isActive ? 'text-blue-700' : 'text-slate-800'
                            }`}
                          >
                            {lesson.title}
                          </span>
                          <span className="text-slate-400">{lesson.videoDuration} min</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}