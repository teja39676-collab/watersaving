const express = require("express");
const pool = require("./config/db");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Travel & Tourism API Running");
});

app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({
            message: "Database Connected Successfully",
            time: result.rows[0].now
        });
    } catch (error) {
        res.status(500).json({
            message: "Database Connection Failed",
            error: error.message
        });
    }
});

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`);
});