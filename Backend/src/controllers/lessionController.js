const LessonModel = require("../models/Lession")
const CourseModel = require("../models/Course")
const SectionModel = require("../models/Section");

async function lessonCreate(req, res) {
    try {

        const {
            course,
            section,
            title,
            description,
            videoUrl,
            videoDuration,
            resourceUrl,
            isPreview,
            order
        } = req.body;


        // Check Course
        const existingCourse = await CourseModel.findById(course);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        // Check Course Ownership
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can add lesson only to your own course"
            });
        }


        // Check Section
        const existingSection = await SectionModel.findById(section);

        if (!existingSection) {
            return res.status(404).json({
                message: "Section not found"
            });
        }


        // Check Section belongs to Course
        if (existingSection.course.toString() !== course) {
            return res.status(400).json({
                message: "Section does not belong to this course"
            });
        }


        // Create Lesson
        const lesson = await LessonModel.create({
            course,
            section,
            title,
            description,
            videoUrl,
            videoDuration,
            resourceUrl,
            isPreview,
            order
        });


        return res.status(201).json({
            message: "Lesson created successfully",
            lesson
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
}

async function lessonGet(req, res) {
    try {

        const lessons = await LessonModel.find()
            .populate("course", "title")
            .populate("section", "title")
            .sort({ order: 1 });

        res.status(200).json({
            message: "Lessons fetched successfully!",
            lessons
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function lessonUpdate(req, res) {
    try {

        const {
            course,
            section,
            title,
            description,
            videoUrl,
            videoDuration,
            resourceUrl,
            isPreview,
            order
        } = req.body;


        // Find Lesson
        const lesson = await LessonModel.findById(req.params.id);

        if (!lesson) {
            return res.status(404).json({
                message: "Lesson not found"
            });
        }


        // Find Course
        const existingCourse = await CourseModel.findById(
            course || lesson.course
        );

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        // Check Course Ownership
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can update only your own course lesson"
            });
        }


        // Update values
        lesson.course = course || lesson.course;
        lesson.section = section || lesson.section;
        lesson.title = title || lesson.title;
        lesson.description = description || lesson.description;
        lesson.videoUrl = videoUrl || lesson.videoUrl;
        lesson.videoDuration = videoDuration ?? lesson.videoDuration;
        lesson.resourceUrl = resourceUrl || lesson.resourceUrl;
        lesson.isPreview = isPreview ?? lesson.isPreview;
        lesson.order = order ?? lesson.order;


        await lesson.save();

        res.status(200).json({
            message: "Lesson updated successfully!",
            lesson
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function lessonDelete(req, res) {
    try {

        const lesson = await LessonModel.findById(req.params.id);

        if (!lesson) {
            return res.status(404).json({
                message: "Lesson not found"
            });
        }


        // Find Course
        const existingCourse = await CourseModel.findById(
            lesson.course
        );

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        console.log("Course Instructor:", existingCourse.instructor.toString());
        console.log("Logged In User:", req.user.id);

        // Check Course Ownership
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own course lesson"
            });
        }



        await LessonModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Lesson deleted successfully!"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

module.exports = {
    lessonCreate,
    lessonGet,
    lessonUpdate,
    lessonDelete
}