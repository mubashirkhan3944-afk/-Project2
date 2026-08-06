const mongoose=require('mongoose');

const postSchema=new mongoose.Schema({
    post:{
        type:String,
        require:true
    },
    caption:{
        type:String,
        require:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        require:true
    },
    likeCount: {
        type: Number,
        default: 0
    },
    saveCount: {
        type:Number,
        default:0
    }
},{timestamps:true,collection:'post'});

const postModel=mongoose.model('post',postSchema);


module.exports=postModel;