const User = require("../models/userModels");
const bcrypt = require("bcryptjs");

exports.signup = async (req, res) => {
    const { username, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = await User.create({
            username,
            password: hashedPassword
        });

        res.status(201).json({
            status: "success",
            data: {
                id: newUser._id,
                username: newUser.username
            }
        });
    } catch (err) {
        res.status(400).json({
            status: "fail",
            message: "Signup failed"
        });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // 1️⃣ Find user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({
                status: "fail",
                message: "Invalid credentials"
            });
        }

        // 2️⃣ Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                status: "fail",
                message: "Invalid credentials"
            });
        }

        // 3️⃣ CREATE SESSION HERE ✅
        req.session.user = {
            id: user._id,
            username: user.username
        };

        // 4️⃣ Respond
        res.status(200).json({
            status: "success",
            message: "Login successful",
            user: req.session.user
        });

    } catch (err) {
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
};
