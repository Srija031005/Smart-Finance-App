const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());          // Allow frontend to access backend
app.use(express.json());  // Parse JSON requests

// Routes
app.use("/api/expenses", require("./routes/expenseRoutes"));  // VERY IMPORTANT

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
