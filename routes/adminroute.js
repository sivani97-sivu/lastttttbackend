const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// REGISTER ADMIN
router.post("/register", async (req, res) => {
    try {
        const { name, place, age, email, education, phone, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = new User({
            name,
            place,
            age,
            email,
            education,
            phone,
            password: hashedPassword,
            role: "admin" // force admin role
        });

        await newAdmin.save();
        res.status(201).json({ message: "Admin registered successfully" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

// LOGIN ADMIN
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Only look for users with role "admin"
        const admin = await User.findOne({ email, role: "admin" });
        if (!admin) {
            return res.status(400).json({ message: "Admin not found or invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Admin not found or invalid credentials" });
        }

        const token = jwt.sign(
            { id: admin._id, email: admin.email, role: admin.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Admin login successful",
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;