# EduLearn - Frontend LMS UI (React + Vite + Tailwind CSS)

A clean, modern, frontend-only Learning Management System UI built with **React**, **Vite**, **Tailwind CSS**, and **React Router**.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd Frontend
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```

---

## 👥 3 Dedicated Role-Based Areas

### 1. 🎓 Student Space (`/student`)
- **Student Dashboard**: `/student/dashboard`
- **My Courses**: `/student/courses`
- **Browse Courses**: `/student/browse-courses`
- **My Progress**: `/student/progress`
- **Quizzes**: `/student/quizzes`
- **Certificates**: `/student/certificates`
- **Reviews**: `/student/reviews`
- **Profile**: `/student/profile`
- *Course Player & Quiz Player*: `/student/learn/:id`, `/student/quiz/:id`, `/student/quiz-result/:id`, `/student/certificate/:id`

### 2. 👨‍🏫 Instructor Studio (`/instructor`)
- **Instructor Dashboard**: `/instructor/dashboard`
- **My Courses**: `/instructor/courses`
- **Create Course**: `/instructor/courses/create`
- **Sections**: `/instructor/sections`
- **Lessons**: `/instructor/lessons`
- **Quizzes**: `/instructor/quizzes`
- **Questions**: `/instructor/questions`
- **Students**: `/instructor/students`
- **Analytics**: `/instructor/analytics`
- **Profile**: `/instructor/profile`

### 3. 🛡️ Admin Console (`/admin`)
- **Admin Dashboard**: `/admin/dashboard`
- **Users**: `/admin/users`
- **Students**: `/admin/students`
- **Instructors**: `/admin/instructors`
- **Courses**: `/admin/courses`
- **Categories**: `/admin/categories`
- **Reviews**: `/admin/reviews`
- **Reports**: `/admin/reports`
- **Settings**: `/admin/settings`
- **Profile**: `/admin/profile`

---

## 🌐 Public & Auth Pages
- **Home**: `/`
- **Courses Catalog**: `/courses`
- **Course Details**: `/courses/:id`
- **Categories**: `/categories`
- **About Us**: `/about`
- **Contact Us**: `/contact`
- **Login**: `/login` (Includes 1-click Quick Role Demo Switcher)
- **Register**: `/register`
- **Forgot Password**: `/forgot-password`

---

## 💡 Code Architecture & Simplification

- **Pure Frontend State**: Uses standard `useState` and dummy mock data from `src/data/`.
- **No Complex Abstractions**: Zero Redux, zero Context API, zero Axios/service layer overhead.
- **Easy Backend Integration**: All dummy data schemas directly mirror standard MongoDB / Express REST API endpoints when you are ready to connect your backend.
