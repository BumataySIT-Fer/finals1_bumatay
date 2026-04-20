const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://20253253_db_user:llfPag0lTEYalFSd@cluster0.cin4reg.mongodb.net/apptech?retryWrites=true&w=majority")
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch(console.error);

// Schema + Model
const feedbackSchema = new mongoose.Schema({
    studentName: String,
    course: String,
    rating: Number,
    comments: String,
});

const Feedback = mongoose.model("Feedback", feedbackSchema, "Feedback");

// Routes
app.post("/feedback", async (req, res) => {
    try {
        const feedback = await Feedback.create(req.body);
        res.json({ message: "Feedback submitted successfully", feedback });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));