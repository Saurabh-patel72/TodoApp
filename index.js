const express = require("express");
const cors = require("cors");

const app = express();

// Load config from env file
require("dotenv").config();

const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Import routes
const todoRoutes = require("./routes/todos");

// Mount API routes
app.use("/api/v1", todoRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("<h1>This is Home Page</h1>");
});

// Connection to DB
const dbConnect = require("./config/database");

// Start server after database connection
dbConnect().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started successfully at ${PORT}`);
    });
});
