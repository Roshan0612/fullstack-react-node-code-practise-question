const bcrypt = require('bcrypt');
const User = require("../model/userschema");

const signUP = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: "Please fill all the details" });
        }

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name: username, email, password: hashedPassword });
        await user.save();

        return res.status(201).json({ message: "User registered successfully", userId: user._id });
    } catch (err) {
        console.error('signup error:', err);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Please fill all the details" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        return res.status(200).json({ message: "User logged in successfully", userId: user._id });
    } catch (err) {
        console.error('login error:', err);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = { signUP, login };