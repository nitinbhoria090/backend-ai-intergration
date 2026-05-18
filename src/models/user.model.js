const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true   //schema level validation to ensure unique username
    },
  
    password: {
        type: String,
        required: true
        
    }
});

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;