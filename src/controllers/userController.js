const User = require('../models/User');

// Create new user
exports.createUser = async (req, res) => {
    const { uid, name } = req.body;
    if (!uid || !name) {
        return res.status(400).json({ error: 'uid and name are required' });
    }
    try {
        const user = new User({ uid, name });
        await user.save();
        res.status(201).json({ message: 'User created', user });
    } catch (err) {
        if (err.code === 11000) {
            res.status(409).json({ error: 'UID already exists' });
        } else {
            res.status(500).json({ error: 'Server error', details: err.message });
        }
    }
};

// Get user by UID
exports.getUserByUid = async (req, res) => {
    const { uid } = req.params;
    try {
        const user = await User.findOne({ uid });
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json({ uid: user.uid, name: user.name });
    } catch (err) {
        res.status(500).json({ error: 'Server error', details: err.message });
    }
};
