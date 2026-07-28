const express=require('express')
const router=express.Router();
const authmiddleware=require('../middleware/authmiddleware');
const validation=require('../validation/authvalidate');
const authcontroller=require('../controller/authcontroller')


router.post('/register',authmiddleware.checkUser,validation.Rules,authcontroller.registerUser);
router.post('/login',authcontroller.loginUser);
router.post('/logout',authcontroller.logoutUser);


module.exports=router