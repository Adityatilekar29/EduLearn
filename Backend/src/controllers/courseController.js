const CourseModel = require("../models/Course");
const CategoryModel = require("../models/Category");
const EnrollmentModel = require("../models/Enrollment");
const ReviewModel = require("../models/Review");
const SectionModel = require("../models/Section");
const LessionModel = require("../models/Lession");
const ProgressModel = require("../models/Progress");

async function createCourse(req, res) {

    try {

        const {
            title,
            description,
            category,
            price,
            level,
        } = req.body

        if (!title || !description || !category) {
            return res.status(400).json({
                message: "Title, description and category are required"
            });
        }

        const existingCategory = await CategoryModel.findById(category);

        if (!existingCategory) {
            return res.status(404).json({
                message: "Category not found"
            });
        };

        if (!req.file) {
            return res.status(400).json({
                message: "Thumbnail is required"
            });
        }

        const course = await CourseModel.create({
            title,
            description,
            instructor: req.user.id,
            category,
            thumbnail: req.file.filename,
            price,
            level,
        });

        res.status(201).json({
            message: "Course created successfully",
            course
        });


    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

};

async function getMyAllCourses(req, res) {

    try {

        const courses = await CourseModel.find({
            instructor: req.user.id
        }).populate("category", "name")

        res.status(200).json({
            message: "My courses fetched successfully",
            courses
        });


    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function updateCourse(req, res) {

    try {
        const {
            title,
            description,
            category,
            price,
            level,
        } = req.body;

        const course = await CourseModel.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        };

        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can update only your own course"
            });
        };

        if (category) {
            const existingCategory = await CategoryModel.findById(category);

            if (!existingCategory) {
                return res.status(404).json({
                    message: "Category not found"
                });
            }

            course.category = category;
        };

        course.title = title || course.title;
        course.description = description || course.description;
        course.price = price ?? course.price;
        course.level = level || course.level;

        if (req.file) {
            course.thumbnail = req.file.filename
        }

        await course.save();

        res.status(200).json({
            message: "Course updated successfully",
            course
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function deleteCourse(req, res) {
    try {
        const course = await CourseModel.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own course"
            });
        }

        await CourseModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Course deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

const getCourseById = async (req, res) => {
    try {
        const course = await CourseModel.findOne({
            _id: req.params.id,
            instructor: req.user.id
        });

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({ course });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};


// ---------- PUBLIC (login न करता) ----------

// प्रत्येक course चे students आणि सरासरी rating काढणे
async function getCourseStats(courseIds) {
    const [enrollCounts, ratings] = await Promise.all([
        EnrollmentModel.aggregate([
            { $match: { course: { $in: courseIds } } },
            { $group: { _id: "$course", count: { $sum: 1 } } }
        ]),
        ReviewModel.aggregate([
            { $match: { course: { $in: courseIds } } },
            { $group: { _id: "$course", avg: { $avg: "$rating" }, count: { $sum: 1 } } }
        ])
    ]);

    const stats = {};

    courseIds.forEach((id) => {
        stats[id.toString()] = { students: 0, rating: 0, reviewCount: 0 };
    });

    enrollCounts.forEach((item) => {
        stats[item._id.toString()].students = item.count;
    });

    ratings.forEach((item) => {
        stats[item._id.toString()].rating = Math.round(item.avg * 10) / 10;
        stats[item._id.toString()].reviewCount = item.count;
    });

    return stats;
}

// सगळे approved courses (search, category, level filter सह)
async function getPublicCourses(req, res) {
    try {
        const { search, category, level } = req.query;

        const filter = { status: "approved" };

        if (category) filter.category = category;
        if (level) filter.level = level;

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        const courses = await CourseModel.find(filter)
            .populate("category", "name")
            .populate("instructor", "name headline")
            .sort({ createdAt: -1 })
            .lean();

        const stats = await getCourseStats(courses.map((course) => course._id));

        const result = courses.map((course) => ({
            ...course,
            ...stats[course._id.toString()]
        }));

        res.status(200).json({
            message: "Courses fetched successfully",
            courses: result
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

// एका approved course चा पूर्ण तपशील (sections + lessons सह)
async function getPublicCourseById(req, res) {
    try {
        const course = await CourseModel.findOne({
            _id: req.params.id,
            status: "approved"
        })
            .populate("category", "name")
            .populate("instructor", "name bio headline experience")
            .lean();

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const stats = await getCourseStats([course._id]);

        const sections = await SectionModel.find({ course: course._id })
            .sort({ order: 1 })
            .lean();

        const lessons = await LessionModel.find({ course: course._id })
            .sort({ order: 1 })
            .lean();

        // video चा link फक्त preview lessons साठी द्यायचा
        const safeLessons = lessons.map((lesson) => ({
            _id: lesson._id,
            section: lesson.section,
            title: lesson.title,
            videoDuration: lesson.videoDuration,
            isPreview: lesson.isPreview,
            order: lesson.order,
            videoUrl: lesson.isPreview ? lesson.videoUrl : null
        }));

        const sectionsWithLessons = sections.map((section) => ({
            ...section,
            lessons: safeLessons.filter(
                (lesson) => lesson.section.toString() === section._id.toString()
            )
        }));

        res.status(200).json({
            message: "Course fetched successfully",
            course: {
                ...course,
                ...stats[course._id.toString()],
                totalLessons: lessons.length,
                sections: sectionsWithLessons
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// ---------- STUDENT: enroll केलेल्या course चे सगळे lessons (video सह) ----------
async function getCourseForLearning(req, res) {
    try {
        const courseId = req.params.id;

        // student enroll आहे का?
        const enrollment = await EnrollmentModel.findOne({
            student: req.user.id,
            course: courseId,
            status: { $in: ["active", "completed"] }
        });

        if (!enrollment) {
            return res.status(403).json({
                message: "You are not enrolled in this course"
            });
        }

        const course = await CourseModel.findById(courseId)
            .populate("instructor", "name")
            .lean();

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const sections = await SectionModel.find({ course: courseId })
            .sort({ order: 1 })
            .lean();

        const lessons = await LessionModel.find({ course: courseId })
            .sort({ order: 1 })
            .lean();

        const progress = await ProgressModel.find({
            student: req.user.id,
            course: courseId,
            completed: true
        }).lean();

        const completedLessonIds = progress.map((item) => item.lesson.toString());

        const sectionsWithLessons = sections.map((section) => ({
            ...section,
            lessons: lessons.filter(
                (lesson) => lesson.section.toString() === section._id.toString()
            )
        }));

        res.status(200).json({
            message: "Course content fetched successfully",
            course: {
                _id: course._id,
                title: course.title,
                instructor: course.instructor,
                sections: sectionsWithLessons,
                completedLessonIds
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

module.exports = {
    createCourse,
    getMyAllCourses,
    updateCourse,
    deleteCourse,
    getCourseById,
    getPublicCourses,
    getPublicCourseById,
    getCourseForLearning
}