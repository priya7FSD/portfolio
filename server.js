require("dotenv").config();
const Contact = require("./models/Contact");
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("portfolio backend is running");
});



app.post("/Contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        const newContact = await Contact.create({
            name,
            email,
            subject,
            message
        });
        res.status(201).json({
            success: true,
            message: "Contact message saved successfully!",
            data: newContact
        });

    } catch (error) {
        console.error("Contact save failed:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to save contact message"
        });
    }
});

const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolioDB";

async function startServer() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.info("MongoDB connected successfully!");
        app.listen(PORT, "0.0.0.0",() => {
            console.info(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exitCode = 1;
    }
}

startServer();
