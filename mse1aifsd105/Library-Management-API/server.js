const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const errorHandler = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();

connectDB();

app.use(express.json());

// Simple root route to confirm API is running
app.get("/", (req, res) => {
  res.json({ message: "Library Management API is running!" });
});

// route prefix changed to include /api for consistency with examples
app.use("/api/books", bookRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});