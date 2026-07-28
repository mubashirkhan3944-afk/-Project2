const mongoose=require('mongoose');

const saveSchema = new mongoose.Schema({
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


const saveModel = mongoose.model('save',saveSchema);


module.exports=saveModel;