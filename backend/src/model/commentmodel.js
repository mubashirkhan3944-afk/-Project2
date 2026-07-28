const mongoose=require('mongoose');

const commentSchema=new mongoose.Schema({
    comment:{
        type:String,
        require:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        require:true,
        ref:'user'
    },
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'post',
        require:true
    }
});


const commentModel=mongoose.model('comment',commentSchema);


module.exports=commentModel;