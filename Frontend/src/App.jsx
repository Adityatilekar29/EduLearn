import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

// Layouts
import PublicLayout from './components/PublicLayout';
import StudentLayout from './Dashboard/Student/StudentLayout';
import InstructorLayout from './Dashboard/Instructor/InstructorLayout';
import AdminLayout from './Dashboard/Admin/AdminLayout';

// react-hot-toast
import { Toaster } from 'react-hot-toast'

// Public Pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Categories from './pages/Categories';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import NotFound from './pages/NotFound';

// Student Dashboard Pages
import StudentDashboard from './Dashboard/Student/StudentDashboard';
import StudentCourses from './Dashboard/Student/StudentCourses';
import StudentBrowseCourses from './Dashboard/Student/StudentBrowseCourses';
import StudentProgress from './Dashboard/Student/StudentProgress';
import StudentQuizzes from './Dashboard/Student/StudentQuizzes';
import StudentCertificates from './Dashboard/Student/StudentCertificates';
import StudentReviews from './Dashboard/Student/StudentReviews';
import StudentProfile from './Dashboard/Student/StudentProfile';

// Instructor Dashboard Pages
import InstructorDashboard from './Dashboard/Instructor/InstructorDashboard';
import InstructorCourses from './Dashboard/Instructor/InstructorCourses';
import InstructorCreateCourse from './Dashboard/Instructor/InstructorCreateCourse';
import InstructorSections from './Dashboard/Instructor/InstructorSections';
import InstructorLessons from './Dashboard/Instructor/InstructorLessons';
import InstructorQuizzes from './Dashboard/Instructor/InstructorQuizzes';
import InstructorQuestions from './Dashboard/Instructor/InstructorQuestions';
import InstructorStudents from './Dashboard/Instructor/InstructorStudents';
import InstructorAnalytics from './Dashboard/Instructor/InstructorAnalytics';
import InstructorProfile from './Dashboard/Instructor/InstructorProfile';

// Admin Dashboard Pages
import AdminDashboard from './Dashboard/Admin/AdminDashboard';
import AdminUsers from './Dashboard/Admin/AdminUsers';
import AdminStudents from './Dashboard/Admin/AdminStudents';
import AdminInstructors from './Dashboard/Admin/AdminInstructors';
import AdminCourses from './Dashboard/Admin/AdminCourses';
import AdminCategories from './Dashboard/Admin/AdminCategories';
import AdminReviews from './Dashboard/Admin/AdminReviews';
import AdminReports from './Dashboard/Admin/AdminReports';
import AdminSettings from './Dashboard/Admin/AdminSettings';
import AdminProfile from './Dashboard/Admin/AdminProfile';
import ProtectedRoute from './Protected/ProtectedRoute';
import StudentLearn from './Dashboard/Student/StudentLearn';
import AdminMessages from './Dashboard/Admin/AdminMessages';

// Automatically scroll to top whenever route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public Website Routes (Includes Public Navbar & Footer) */}

        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/course-details" element={<CourseDetails />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Student Portal Routes */}

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/student/dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="courses" element={<StudentCourses />} />
          <Route path="browse-courses" element={<StudentBrowseCourses />} />
          <Route path="progress" element={<StudentProgress />} />
          <Route path="quizzes" element={<StudentQuizzes />} />
          <Route path="certificates" element={<StudentCertificates />} />
          <Route path="reviews" element={<StudentReviews />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="learn/:courseId" element={<StudentLearn />} />
        </Route>

        {/* Instructor Portal Routes */}

        <Route
          path="/instructor"
          element={
            <ProtectedRoute role="instructor">
              <InstructorLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/instructor/dashboard" replace />} />
          <Route path="dashboard" element={<InstructorDashboard />} />
          <Route path="courses" element={<InstructorCourses />} />
          <Route path="create-course" element={<InstructorCreateCourse />} />
          <Route path="sections" element={<InstructorSections />} />
          <Route path="lessons" element={<InstructorLessons />} />
          <Route path="quizzes" element={<InstructorQuizzes />} />
          <Route path="questions" element={<InstructorQuestions />} />
          <Route path="students" element={<InstructorStudents />} />
          <Route path="analytics" element={<InstructorAnalytics />} />
          <Route path="profile" element={<InstructorProfile />} />
        </Route>

        {/* Admin Portal Routes */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="instructors" element={<AdminInstructors />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="messages" element={<AdminMessages />} />
        </Route>


      </Routes>

      <div><Toaster
        position="top-center"
        containerStyle={{ top: 70 }}
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: { fontWeight: 650 }
        }}
      /></div>

    </BrowserRouter>
  );
};

export default App;