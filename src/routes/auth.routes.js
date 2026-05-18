const express = require('express');
const userModel = require('../models/user.model');
const router = express.Router();
jsonwebtoken = require('jsonwebtoken');
const {registerController, loginController} = require('../controllers/auth.controller');


router.post('/register', registerController);
router.post('/login', loginController);


module.exports = router;