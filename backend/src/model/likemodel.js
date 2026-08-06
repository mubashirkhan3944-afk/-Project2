const mongoose=require('mongoose');

const likeSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        require:true
    },
    postid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'post',
        require:true
    },
    post:{
        type:String,
        require:true
    }
});

const likeModel=mongoose.model('like',likeSchema);


module.exports=likeModel;