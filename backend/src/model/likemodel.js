const mongoose=require('mongoose');

const likeSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        require:true
    },
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'post',
        require:true
    }
});

const likeModel=require('like',likeSchema);


module.exports=likeModel;