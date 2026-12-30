const express = require("express");
const path = require("path");

const { createProxyMiddleware } =
    require("http-proxy-middleware");

const app = express();

const PORT = process.env.PORT || 3000;

const BACKEND_URL =
    process.env.BACKEND_URL || "http://127.0.0.1:5000";


// Forward API requests to Flask backend
app.use("/api", createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true
}));


// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));


// Health check
app.get("/health", (req, res) => {
    res.json({
        message: "Express Frontend is running"
    });
});


// Start Express server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend running on port ${PORT}`);
});