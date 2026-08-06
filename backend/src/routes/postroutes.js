const express=require('express');
const router=express.Router();
const multer = require('multer');
const authmiddleware=require('../middleware/authmiddleware');
const postcontroller=require('../controller/postcontroller');


const Upload=multer({storage:multer.memoryStorage()});


router.post('/create-post',authmiddleware.checkLogin,Upload.single('post'),postcontroller.createPost);
router.get('/get-posts',postcontroller.getPost);
router.post('/like',authmiddleware.checkLogin,postcontroller.likePost);
router.post('/save',authmiddleware.checkLogin,postcontroller.savePost);
router.get('/profile',authmiddleware.checkLogin,postcontroller.getUser);
router.get('/profile-save',authmiddleware.checkLogin,postcontroller.getSavePost);
router.get('/profile-like',authmiddleware.checkLogin,postcontroller.getLikePost);
// router.post('/like')


module.exports=router;