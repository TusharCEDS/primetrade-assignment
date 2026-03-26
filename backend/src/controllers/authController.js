const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (await User.findOne({ email })) {
            return res.status(400).json({ success: false, message: 'Email already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword });
        await user.save();
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
        res.json({ success: true, message: 'User registered successfully', user: { name, email }, token });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Error registering user', error: error.message });
    }
}
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) {
                return res.status(500).json({ success: false, message: 'Error comparing passwords', error: err.message });
            }
            if(!isMatch){
                return res.status(400).json({ success: false, message: 'Invalid password' });
            }
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
            res.json({ success: true, message: 'User logged in successfully', user: { email }, token });
            
        });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Error logging in user', error: error.message });
    }
}
module.exports = { registerUser, loginUser }