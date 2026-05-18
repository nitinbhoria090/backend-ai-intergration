
// api ke ander kya hoga or kase hoga uske kaam mein ayegi
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

async function registerController(req, res){

    const {username, password} = req.body;

    const isUseralreadyExist = await userModel.findOne({
        username
    })
    if(isUseralreadyExist){
        return res.status(400).json({
            massage: "username already exist"
        })
    }

    const user =  await userModel.create({
                 username,
                  password: await bcrypt.hash(password, 10)
    })
    const token = jwt.sign({userId: user._id}, process.env.SECRET_KEY, {expiresIn: '1h'});
    res.cookie('token', token)
    return res.status(201).json({
        massage: "user register successfully",
    })


}

async function loginController(req, res){
    const {username, password} = req.body;
    const user = await userModel.findOne({
        username
    })
    if(!user){
        return res.status(401).json({
            message: "user not found"
        })
    }
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if(!isPasswordMatch){
        return res.status(401).json({
            message: "invalid  password"
        })
    }

    const token = jwt.sign({
        userId: user._id
    }, process.env.SECRET_KEY);
    res.cookie('token', token);

    return res.status(200).json({
        message: "login successfully"
    })
}


module.exports = {
    registerController,
    loginController,
}