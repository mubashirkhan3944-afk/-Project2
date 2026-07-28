const userModel=require('../model/usermodel');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcryptjs')


async function registerUser(req,res){
    const {username,email,password}=req.body;

    const hash=await bcrypt.hash(password,10);

    const user = await userModel.create({username,email,password:hash});


    res.status(200).json({
        message:'User created successfully',
        user
    })

}

async function loginUser(req,res){
    const { username, email, password } = req.body;

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: 'Dont have an account!'
        })
    }
    const corrpassword = await bcrypt.compare(password, user.password);

    if (!corrpassword || username != user.username) {
        return res.status(400).json({
            message: "Incorrect credentials"
        })
    }

    if (req.cookies.token) {
        return res.status(400).json({
            message: "Already logged in"
        })
    }

    const token =jwt.sign({
        id:user._id
    },process.env.JWT_KEY);

    res.cookie('token',token,
        {maxAge:1000*24*60*60}
    );
    res.status(200).json({
        message:'Login Successfull'
    });

}

async function logoutUser(req,res){
    if(!req.cookies.token){
        return res.status(400).json({
            message:"Already logged out"
        })
    }
    res.clearCookie("token");
    res.status(200).json({
        message:"Logout Successfull"
    })
}

module.exports={registerUser,loginUser,logoutUser};