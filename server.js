const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
const FRONTEND_URL = process.env.FRONTEND_URL || "*";
connectDB();

const app = express();

// Middlewares
const corsOptions = {
  origin: FRONTEND_URL,   // e.g. "https://mca-frontend.vercel.app"
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use("/api/faculty", require("./routes/facultyRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/timetable", require("./routes/timetableRoutes"));
app.use("/api/notices", require("./routes/noticeRoutes"));
app.use("/api/achievements", require("./routes/achievementRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
