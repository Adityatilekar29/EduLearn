const CertificateModel = require("../models/Certificate");
const CourseModel = require("../models/Course");
const EnrollmentModel = require("../models/Enrollment");

// Create Certificate
async function createCertificate(req, res) {
    try {
        const { course } = req.body;

        const existingCourse = await CourseModel.findById(course);
        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const existingCert = await CertificateModel.findOne({
            student: req.user.id,
            course: course
        });

        if (existingCert) {
            return res.status(200).json({
                message: "Certificate already exists",
                certificate: existingCert
            });
        }

        const certificateId = "CERT-" + Date.now();

        const certificate = await CertificateModel.create({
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
        // 1. जे कोर्सेस आधीच complete झाले आहेत पण सर्टिफिकेट बनले नाही, ते आपोआप तयार करा
        const completedEnrollments = await EnrollmentModel.find({
            student: req.user.id,
            status: "completed"
        });

        for (const enr of completedEnrollments) {
            const exists = await CertificateModel.findOne({
                student: req.user.id,
                course: enr.course
            });

            if (!exists) {
                await CertificateModel.create({
                    student: req.user.id,
                    course: enr.course,
                    certificateId: `CERT-${Date.now()}-${enr.course.toString().slice(-4)}`
                });
            }
        }

        // 2. सर्व सर्टिफिकेट्स fetch करा
        const certificates = await CertificateModel.find({
            student: req.user.id
        }).populate("course", "title");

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