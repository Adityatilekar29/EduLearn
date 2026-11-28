const CertificateModel = require("../models/Certificate");
const CourseModel = require("../models/Course");


// Create Certificate
async function createCertificate(req, res) {

    try {

        const { course } = req.body;


        // Course check
        const existingCourse =
            await CourseModel.findById(course);

        if (!existingCourse) {

            return res.status(404).json({
                message: "Course not found"
            });

        }


        // Certificate ID
        const certificateId =
            "CERT-" + Date.now();


        // Create Certificate
        const certificate =
            await CertificateModel.create({

                student: req.user.id,

                course: course,

                certificateId: certificateId

            });


        res.status(201).json({

            message: "Certificate created successfully",

            certificate: certificate

        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });

    }
}



// Get My Certificates
async function getMyCertificates(req, res) {

    try {

        const certificates =
            await CertificateModel.find({
                student: req.user.id
            })
            .populate("course", "title");


        res.status(200).json({

            message: "Certificates fetched successfully",

            certificates: certificates

        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });

    }
}



module.exports = {
    createCertificate,
    getMyCertificates
};