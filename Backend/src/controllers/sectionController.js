const SectionModel = require("../models/Section");
const CourseModel = require("../models/Course");

// =========================
// CREATE SECTION
// =========================

async function createSection(req, res) {
    try {
        const { title, course, order } = req.body;

        if (!title || !course) {
            return res.status(400).json({
                message: "Title and course are required"
            });
        }

        // Check course exists
        const existingCourse = await CourseModel.findById(course);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        // Check course belongs to logged-in instructor
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can add section only to your own course"
            });
        }

        const section = await SectionModel.create({
            title,
            course,
            order
        });

        res.status(201).json({
            message: "Section created successfully",
            section
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// =========================
// GET SECTIONS BY COURSE
// =========================
async function getSectionsByCourse(req, res) {
    try {
        const { courseId } = req.params;

        // Check course exists
        const existingCourse = await CourseModel.findById(courseId);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const sections = await SectionModel.find({
            course: courseId
        }).sort({ order: 1 });

        res.status(200).json({
            message: "Sections fetched successfully",
            sections
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// =========================
// UPDATE SECTION
// =========================
async function updateSection(req, res) {
    try {
        const { title, order } = req.body;

        const section = await SectionModel.findById(req.params.id);

        if (!section) {
            return res.status(404).json({
                message: "Section not found"
            });
        }

        // Find course
        const course = await CourseModel.findById(section.course);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        // Check ownership
        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can update only your own course section"
            });
        }

        section.title = title || section.title;
        section.order = order ?? section.order;

        await section.save();

        res.status(200).json({
            message: "Section updated successfully",
            section
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// =========================
// DELETE SECTION
// =========================
async function deleteSection(req, res) {
    try {
        const section = await SectionModel.findById(req.params.id);

        if (!section) {
            return res.status(404).json({
                message: "Section not found"
            });
        }

        // Find course
        const course = await CourseModel.findById(section.course);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        // Check ownership
        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own course section"
            });
        }

        await SectionModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Section deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


module.exports = {
    createSection,
    getSectionsByCourse,
    updateSection,
    deleteSection
};