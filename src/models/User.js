const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    uid: { type: String, unique: true, required: true },
    name: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
