const ReviewModel = require("../models/Review");
const CourseModel = require("../models/Course");

async function createReview(req, res) {

    try {
        const { course, rating, comment } = req.body

        const existingCourse = await CourseModel.findById(course);

        if (!existingCourse) {
            return res.json({
                message: "Course Not Found"
            })
        };

        const review = await ReviewModel.create({
            student: req.user.id,
            course,
            rating,
            comment
        });

        res.status(201).json({

            message: "Review added successfully",

            review: review

        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function getCourseReviews(req, res) {
    try {
        console.log("Course ID:", req.params.courseId);

        const reviews = await ReviewModel.find({
            course: req.params.courseId
        }).populate("student", "name");

        res.status(200).json({
            message: "Reviews fetched successfully",
            reviews
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function getMyReviews(req, res) {
    try {
        const reviews = await ReviewModel.find({
            student: req.user.id
        })
            .populate("course", "title")
            .populate("student", "name");

        res.status(200).json({
            message: "My reviews fetched successfully",
            reviews
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error"
        });
    }
}


module.exports = {
    createReview,
    getCourseReviews,
    getMyReviews
}