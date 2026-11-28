const crypto = require("crypto");
const Razorpay = require("razorpay");

const CourseModel = require("../models/Course");
const EnrollmentModel = require("../models/Enrollment");
const PaymentModel = require("../models/payment");

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// ==========================================
// 1. ORDER बनवणे  (Pay बटण दाबल्यावर)
// ==========================================
async function createOrder(req, res) {
    try {
        const { course } = req.body;

        if (!course) {
            return res.status(400).json({
                message: "Course is required"
            });
        }

        const existingCourse = await CourseModel.findById(course);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (existingCourse.status !== "approved") {
            return res.status(400).json({
                message: "You can enroll only in approved courses"
            });
        }

        // आधीच enroll आहे का?
        const alreadyEnrolled = await EnrollmentModel.findOne({
            student: req.user.id,
            course: course
        });

        if (alreadyEnrolled) {
            return res.status(400).json({
                message: "You are already enrolled in this course"
            });
        }

        // फुकट course: payment नको, थेट enroll
        if (!existingCourse.price || existingCourse.price <= 0) {
            await EnrollmentModel.create({
                student: req.user.id,
                course: course
            });

            return res.status(201).json({
                message: "Enrolled successfully",
                free: true
            });
        }

        // किंमत नेहमी database मधून (frontend वर विश्वास ठेवायचा नाही)
        const amountInPaise = Math.round(existingCourse.price * 100);

        const order = await razorpay.orders.create({
            amount: amountInPaise,
            currency: "INR",
            receipt: `rcpt_${Date.now()}`
        });

        await PaymentModel.create({
            student: req.user.id,
            course: course,
            amount: existingCourse.price,
            razorpayOrderId: order.id
        });

        res.status(201).json({
            message: "Order created",
            free: false,
            order: {
                id: order.id,
                amount: order.amount,
                currency: order.currency
            },
            keyId: process.env.RAZORPAY_KEY_ID
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Could not create order",
            error: error.message
        });
    }
}

// ==========================================
// 2. PAYMENT तपासणे + ENROLL करणे  (payment झाल्यावर)
// ==========================================
async function verifyPayment(req, res) {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({
                message: "Payment details are required"
            });
        }

        // ही order याच student ची आहे का?
        const payment = await PaymentModel.findOne({
            razorpayOrderId: razorpay_order_id,
            student: req.user.id
        });

        if (!payment) {
            return res.status(404).json({
                message: "Payment record not found"
            });
        }

        // आधीच यशस्वी असेल तर पुन्हा काही करू नकोस
        if (payment.status === "paid") {
            return res.status(200).json({
                message: "Payment already verified"
            });
        }

        // Razorpay ची सही (signature) तपासणे
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {
            payment.status = "failed";
            await payment.save();

            return res.status(400).json({
                message: "Payment verification failed"
            });
        }

        // Payment खरं आहे
        payment.status = "paid";
        payment.razorpayPaymentId = razorpay_payment_id;
        await payment.save();

        // Enroll करणे (आधी नसेल तर)
        const alreadyEnrolled = await EnrollmentModel.findOne({
            student: req.user.id,
            course: payment.course
        });

        if (!alreadyEnrolled) {
            await EnrollmentModel.create({
                student: req.user.id,
                course: payment.course
            });
        }

        res.status(200).json({
            message: "Payment successful. You are enrolled!"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

module.exports = {
    createOrder,
    verifyPayment
};