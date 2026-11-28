import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Clock,
  Award,
  CheckCircle,
  Users,
  Calendar,
  Layers,
  Star
} from 'lucide-react';
import toast from 'react-hot-toast';
import AuthUser from '../Auth/AuthUser';
import { IMG_URL } from '../Helper/url_helper';

// Razorpay चा checkout script एकदाच load करणे
const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

// मिनिटांना "2h 15m" असं करणे
const formatMinutes = (minutes) => {
  const total = Math.round(minutes || 0);
  const h = Math.floor(total / 60);
  const m = total % 60;

  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { http } = AuthUser();

  const [course, setCourse] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  // login केलेला user (नसेल तर null)
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch (error) {
    user = null;
  }
  const token = localStorage.getItem('token');

  // 1. Course चा तपशील आणणे
  const getCourse = async () => {
    try {
      const res = await http.get(`/courses/public/${id}`);
      setCourse(res.data.course);
    } catch (error) {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  // 2. Reviews आणणे
  const getReviews = async () => {
    try {
      const res = await http.get(`/get/course/${id}`);
      setReviews(res.data.reviews || []);
    } catch (error) {
      console.log(error);
    }
  };

  // 3. Student असेल तर आधीच enroll आहे का ते बघणे
  const checkEnrolled = async () => {
    if (!token || user?.role !== 'student') return;

    try {
      const res = await http.get('/enrollment/get');
      const found = (res.data.enrollments || []).some(
        (item) => item.course?._id === id
      );
      setIsEnrolled(found);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCourse();
    getReviews();
    checkEnrolled();
  }, [id]);

  // 4. Enroll / Pay बटण
  const handleEnroll = async () => {
    // login नसेल तर Login page ला
    if (!token) {
      toast.error('login required');
      navigate('/login');
      return;
    }

    try {
      setEnrolling(true);

      // Step 1: backend कडून order मागणे
      const res = await http.post('/payment/create-order', { course: id });

      // फुकट course: थेट enroll झाला
      if (res.data.free) {
        toast.success('Enroll sucessfully!');
        setIsEnrolled(true);
        navigate('/student/courses');
        return;
      }

      // Step 2: Razorpay चा script load करणे
      const loaded = await loadRazorpay();

      if (!loaded) {
        toast.error('Razorpay load not yet. Internet check.');
        setEnrolling(false);
        return;
      }

      // Step 3: Razorpay payment window उघडणे
      const options = {
        key: res.data.keyId,
        amount: res.data.order.amount,
        currency: res.data.order.currency,
        order_id: res.data.order.id,
        name: 'EduLearn',
        description: course.title,
        prefill: {
          name: user?.name || '',
          email: user?.email || ''
        },
        theme: { color: '#2563eb' },

        // Payment यशस्वी झाल्यावर हे चालतं
        handler: async (response) => {
          try {
            // Step 4: backend ला सांगून payment तपासणे आणि enroll करणे
            await http.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            toast.success('Payment successfully! Course enroll complete.');
            setIsEnrolled(true);
            navigate('/student/courses');
          } catch (error) {
            toast.error(
              error.response?.data?.message || 'Payment check not yet'
            );
          } finally {
            setEnrolling(false);
          }
        },

        // user ने payment window बंद केली तर
        modal: {
          ondismiss: () => {
            setEnrolling(false);
          }
        }
      };

      const razorpayWindow = new window.Razorpay(options);

      razorpayWindow.on('payment.failed', (failure) => {
        toast.error(failure.error?.description || 'Payment failed');
        setEnrolling(false);
      });

      razorpayWindow.open();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Enroll not yet');
      setEnrolling(false);
    }
  };

  if (loading) {
    return <div className="p-20 text-center text-slate-500">Loading course...</div>;
  }

  if (notFound || !course) {
    return (
      <div className="p-20 text-center space-y-4">
        <p className="text-slate-600">Course सापडला नाही.</p>
        <Link to="/courses" className="text-blue-600 font-bold text-sm">
          ← Back to Courses
        </Link>
      </div>
    );
  }

  // ---- आकडे ----
  const sections = course.sections || [];

  const totalMinutes = sections.reduce(
    (sum, section) =>
      sum + section.lessons.reduce((s, lesson) => s + (lesson.videoDuration || 0), 0),
    0
  );

  const instructorName = course.instructor?.name || 'Instructor';

  // Enroll बटणाचं काम role प्रमाणे
  let enrollButton;

  if (user && user.role !== 'student') {
    enrollButton = (
      <div className="w-full py-3.5 text-center text-xs font-bold text-slate-500 bg-slate-100 rounded-xl">
        only students enroll yet
      </div>
    );
  } else if (isEnrolled) {
    enrollButton = (
      <Link
        to="/student/courses"
        className="block w-full py-3.5 text-center text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md transition-all"
      >
        ✓ Enrolled — Go to My Courses
      </Link>
    );
  } else {
    enrollButton = (
      <button
        type="button"
        onClick={handleEnroll}
        disabled={enrolling}
        className="block w-full py-3.5 text-center text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-xl shadow-md shadow-blue-500/30 transition-all"
      >
        {enrolling
          ? 'Processing...'
          : !token
            ? 'Login to Enroll'
            : course.price > 0
              ? `Pay ₹${course.price} & Enroll`
              : 'Enroll for Free'}
      </button>
    );
  }

  return (
    <div className="pb-20 space-y-8">
      {/* Top Banner with Dark Navy Theme */}
      <div className="bg-[#0f172a] text-white pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link to="/courses" className="hover:text-white">
              Courses
            </Link>
            <span>/</span>
            <span className="text-white">{course.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {course.category?.name && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-600/30 text-blue-300 border border-blue-400/40">
                    {course.category.name}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 capitalize">
                  {course.level}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {course.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-300 pt-2">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  {course.reviewCount > 0 ? (
                    <>
                      <span>★ {course.rating}</span>
                      <span className="text-slate-400 font-normal">
                        ({course.reviewCount} reviews)
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-400 font-normal">No reviews yet</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>{course.students} students enrolled</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>
                    Updated{' '}
                    {new Date(course.updatedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              {/* Instructor snippet */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-bold flex items-center justify-center ring-2 ring-blue-500/40">
                  {instructorName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <span className="text-xs text-slate-400">Created by</span>
                  <p className="text-sm font-bold text-white">{instructorName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Course Description */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900">Course Description</h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {course.description}
              </p>
            </div>

            {/* Course Content / Curriculum */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">Course Content</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {sections.length} sections • {course.totalLessons} lessons •{' '}
                  {formatMinutes(totalMinutes)} total duration
                </p>
              </div>

              {sections.length === 0 && (
                <p className="text-sm text-slate-500">Content लवकरच येईल.</p>
              )}

              <div className="space-y-3">
                {sections.map((section, sectionIndex) => {
                  const sectionMinutes = section.lessons.reduce(
                    (sum, lesson) => sum + (lesson.videoDuration || 0),
                    0
                  );

                  return (
                    <div
                      key={section._id}
                      className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm"
                    >
                      <div className="p-4 bg-slate-50 flex items-center justify-between font-bold text-sm text-slate-900">
                        <span>
                          Section {sectionIndex + 1}: {section.title}
                        </span>
                        <span className="text-xs text-slate-500 font-normal">
                          {section.lessons.length} lessons • {formatMinutes(sectionMinutes)}
                        </span>
                      </div>

                      <div className="divide-y divide-slate-100 p-2 text-xs text-slate-700">
                        {section.lessons.map((lesson, lessonIndex) => (
                          <div
                            key={lesson._id}
                            className="p-2.5 flex items-center justify-between"
                          >
                            <span>
                              {lessonIndex + 1}. {lesson.title}
                              {lesson.isPreview && (
                                <span className="ml-2 px-1.5 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-700 rounded">
                                  Preview
                                </span>
                              )}
                            </span>
                            <span className="text-slate-400">
                              {lesson.videoDuration} min
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Instructor Profile Card */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900">About the Instructor</h3>
              <div className="flex flex-col sm:flex-row items-start gap-5">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white text-3xl font-extrabold flex items-center justify-center shrink-0">
                  {instructorName.charAt(0).toUpperCase()}
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-slate-900">{instructorName}</h4>

                  {course.instructor?.headline && (
                    <p className="text-xs font-semibold text-blue-600">
                      {course.instructor.headline}
                    </p>
                  )}

                  {course.instructor?.experience > 0 && (
                    <p className="text-xs text-slate-500">
                      {course.instructor.experience} years of experience
                    </p>
                  )}

                  {course.instructor?.bio && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                      {course.instructor.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900">Student Reviews</h3>

              {reviews.length === 0 && (
                <p className="text-sm text-slate-500">अजून reviews नाहीत.</p>
              )}

              <div className="divide-y divide-slate-100">
                {reviews.map((review) => (
                  <div key={review._id} className="py-3 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">
                        {review.student?.name || 'Student'}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400" /> {review.rating}
                      </span>
                    </div>
                    {review.comment && (
                      <p className="text-xs sm:text-sm text-slate-600">{review.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Card */}
          <div className="lg:col-span-4 lg:-mt-64 relative z-20">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-7 space-y-6 sticky top-24">
              {/* Thumbnail */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900">
                {course.thumbnail ? (
                  <img
                    src={IMG_URL + '/' + course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl">
                    📘
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="space-y-1">
                <span className="text-3xl font-extrabold text-slate-900">
                  {course.price > 0 ? `₹${course.price}` : 'Free'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {enrollButton}

                <Link
                  to="/contact"
                  className="block w-full py-3 text-center text-xs font-bold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl transition-all"
                >
                  Contact for Inquiries
                </Link>
              </div>

              {/* Course Includes */}
              <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                <h5 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                  This course includes:
                </h5>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{formatMinutes(totalMinutes)} on-demand video</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{course.totalLessons} lessons</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Full lifetime access</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Certificate of completion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;