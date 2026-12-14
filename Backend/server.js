const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("node:path");

const app = express();
const ConnectDB = require("./src/db/db");

const authRoutes = require("./src/routes/authRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const instructorRoutes = require("./src/routes/instructorRoutes");
const studentRoutes = require("./src/routes/studentRoutes");
const categoryRoutes = require("./src/routes/categoryRoutes");
const courseRoutes = require("./src/routes/courseRoute");
const sectionRoutes = require("./src/routes/SectionRoutes");
const lessonRoutes = require("./src/routes/lessonRoutes");
const enrollmentRoutes = require("./src/routes/enrollmentRoute");
const progressRoutes = require("./src/routes/progressRouter");
const quizRoutes = require("./src/routes/quizRoutes");
const questionRoutes = require("./src/routes/questionRoutes");
const quizResultRoutes = require("./src/routes/quizResultRoutes");
const reviewRoutes = require("./src/routes/reviewRoutes");
const certificateRoutes = require("./src/routes/certificateRoute");
const paymentRoute = require("./src/routes/paymentRoute");
const contactRoutes = require("./src/routes/contactRoute");

require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

ConnectDB();

// १. आधी middlewares (cors आणि json)
app.use(cors({
  origin: "*",
  credentials: true,
}));
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "media")));

// २. नंतर सगळे routes
app.use("/api", authRoutes);
app.use("/api", adminRoutes);
app.use("/api", instructorRoutes);
app.use("/api", studentRoutes);
app.use("/api", categoryRoutes);
app.use("/api", courseRoutes);
app.use("/api", sectionRoutes);
app.use("/api", lessonRoutes);
app.use("/api", enrollmentRoutes);
app.use("/api", progressRoutes);
app.use("/api", quizRoutes);
app.use("/api", questionRoutes);
app.use("/api", quizResultRoutes);
app.use("/api", reviewRoutes);
app.use("/api", certificateRoutes);
app.use("/api", paymentRoute);
app.use("/api", contactRoutes);

app.get("/", (req, res) => {
  res.send("LMS Backend is Running");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});