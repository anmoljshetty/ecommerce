// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true
    },
    age : {
        type: Number,
        required: true
    }
}, { timestamps: true }); // Adding timestamps is a common practice

const UserModel = mongoose.model("users", userSchema);

export default UserModel; // Export the model directly
