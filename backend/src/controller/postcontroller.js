const postModel=require('../model/postmodel');
const {uploadfile}=require('../services/storageservice');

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
        return res.status(400).json({
            message:'Error uploading file',
            error
        })
    }
}

async function getPost(req,res){
    try{
        const post = await postModel.find();

        res.status(200).json({
            post
        })
    }catch(error){
        return res.status(400).json({
            message:'Error fetching posts'
        })
    }
}

async function getPostByID(req,res){
    const postid=req.params.id;
    try{
        const post = await postModel.findById(postid);
        if (!post) {
            return res.status(400).json({
                message: 'No such post'
            })
        }

        res.status(200).json({
            post
        })
    }catch(error){
        return res.json(error)
    }
}

module.exports={createPost,getPost,getPostByID};