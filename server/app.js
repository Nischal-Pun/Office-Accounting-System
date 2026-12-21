const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const courseRoutes = require("./routes/courseRoutes");
const employeeRoutes = require("./Routes/employeeRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const studentRoutes = require("./routes/studentRoutes");
const salaryRoutes = require("./routes/salaryRoutes");
const dueRoutes = require("./routes/dueRoutes");
const feePaymentRoutes = require("./routes/feePaymentRoutes");
const settingRoutes = require("./routes/settingRoutes");
const activityRoutes = require("./routes/activityRoutes");
const importRoutes = require("./routes/importRoutes");

// Register API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/incomes", incomeRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/salary", salaryRoutes);
app.use("/api/dues", dueRoutes);
app.use("/api", feePaymentRoutes);
app.use("/api/settings", settingRoutes);
app.use("/api/activity", activityRoutes);
app.use("/api/import", importRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Office Accounting System API is running");
});

module.exports = app;