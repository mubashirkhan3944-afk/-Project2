const userModel=require('../model/usermodel');
const bcrypt=require('bcryptjs')
const jwt = require('jsonwebtoken')

async function checkUser(req,res,next){
    const {email}=req.body;

    const user=await userModel.findOne({email});

    if(user){
        return res.status(400).json({
            message:"User alread exists"
        })
    }
    next();
}

async function checkLogin(req,res,next){
    const token=req.cookies.token;

    if(!token){
        return res.status(400).json({
            message:'Log in to create post!'
        })
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY,);


    if(!decoded){
        return res.status(400).json({
            message:'Invalid token'
        })
    }

    const user = await userModel.findById(decoded.id);


    req.user=user;
    next();

}

module.exports={checkUser,checkLogin}