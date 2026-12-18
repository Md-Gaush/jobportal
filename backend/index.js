const express = require("express");
const app = express();

require("dotenv").config();

const cookieParser = require("cookie-parser");
const cors = require("cors");

const connectDB = require("./utils/db");

const userRoute = require("./Routes/userRoutes");
const companyRoute = require("./Routes/companyRoute");
const jobRoute = require("./Routes/jobRoute");
const applicationRoute = require("./Routes/applicationRoute");

// Trust Render proxy
app.set("trust proxy", 1);

// CORS
app.use(cors({
  origin:"http://localhost:5173",
  credentials: true,
}));

// [
//   "http://localhost:5173",
//   "https://frontend-one-gray-55.vercel.app",
// ],

app.get("/", (req, res) => {
  res.status(200).json({
      success: true,
      message: "Job Portal Backend is Running"
  });
});
// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/user", userRoute);
app.use("/api/company", companyRoute);
app.use("/api/job", jobRoute);
app.use("/api/application", applicationRoute);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log("Server is running on", port);
  connectDB();
});