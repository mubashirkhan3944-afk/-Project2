const postModel=require('../model/postmodel');
const {uploadfile}=require('../services/storageservice');
const likeModel=require('../model/likemodel')
const saveModel = require('../model/savemodel')
const userModel = require('../model/usermodel')

async function createPost(req,res){

    const {caption}=req.body;

    try{
        const upload = await uploadfile(req.file.buffer.toString('base64'));

        const post = await postModel.create({
            post:upload.url,
            caption,
            user:req.user.id
        })

        res.status(200).json({
            message:'post created successfully',
            post
        })

    }catch(error){
        console.log(error)
        return res.status(400).json({
            message:'Error uploading file',
            error
        })
    }
}

async function getPost(req,res){
    try{

        const posts=await postModel.countDocuments();

        const post = await postModel.find();

        res.status(200).json({
            posts,
            post
        })
    }catch(error){
        return res.status(400).json({
            message:'Error fetching posts'
        })
    }
}

async function getSavePost(req,res){
    const user=req.user;

    const save = await saveModel.find({user:user._id});

    return res.status(200).json({
        save
    })
}

async function getLikePost(req,res){
    const user = req.user;

    const like = await likeModel.find({user:user._id});

    return res.status(200).json({
        like
    })
}

async function likePost(req,res){
    const postid =req.body.post._id;
    const user=req.user;

    try{

        const check = await likeModel.findOne({user,postid});

        if(check){

            await likeModel.findOneAndDelete({user,postid});

            await postModel.findByIdAndUpdate(postid, {
                $inc: { likeCount: -1 }
            })

            return res.status(200).json({
                check
            })
        }

        const like = await likeModel.create({ user, postid , post:req.body.post.post});

        await postModel.findByIdAndUpdate(postid, {
            $inc: { likeCount: 1 }
        })

        return res.status(201).json({
            like
        })

    }catch(error){
        return res.status(200).json(error);
    }


}

async function savePost(req,res){
    const user=req.user;

    const postid = req.body.post._id;

    try{

        const check = await saveModel.findOne({user,postid});

        if(check){
            await saveModel.findOneAndDelete({user,postid});

            await postModel.findByIdAndUpdate(postid,{
                $inc:{saveCount:-1}
            })

            return res.status(201).json({
                check
            })
        }

        const save = await saveModel.create({user,postid,post:req.body.post.post});

        await postModel.findByIdAndUpdate(postid,{
            $inc:{ saveCount: 1 }
        })

        return res.status(201).json({
            save
        })

    }
    catch(error){
        return res.status(400).json({
            error
        })
    }
}

async function getUser(req,res){
    const user=req.user;
    const postid=req.user._id

    try {
        const post = await postModel.find({ user:postid })

        if (!post) {
            return res.status(400).json({
                message: 'No such post'
            })
        }

        res.status(200).json({
            post,
            user
        })
    } 
    catch (error) {
        return res.json(error)
    }
}

async function getProfile(req,res){
    const user = req.body.user.id;


    try{

        const posts = await postModel.find({user}); 
        const profileuser = await userModel.findById(user);

        return res.status(200).json({
            posts,
            profileuser
        })

    }catch(error){
        return res.status(400).json(error);
    }
}

async function deletePost(req,res){
    const post = req.body.post._id;

    try{

        const delpost = await postModel.findByIdAndDelete(post);

        res.status(200).json({
            message:'post deleted successfully'
        })

    }catch(err){
        return res.status(400).json(err);
    }
}


module.exports={
    createPost,
    getPost,
    likePost,
    getUser,
    savePost,
    getSavePost,
    getLikePost,
    getProfile,
    deletePost,
};