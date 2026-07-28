const express=require('express');
const router=express.Router();
const multer = require('multer');
const authmiddleware=require('../middleware/authmiddleware');
const postcontroller=require('../controller/postcontroller');


const Upload=multer({storage:multer.memoryStorage()});


router.post('/create-post',authmiddleware.checkLogin,Upload.single('post'),postcontroller.createPost);
router.get('/get-posts',postcontroller.getPost);
router.get('/get-post/:id',postcontroller.getPostByID);



module.exports=router;