const express=require('express')
const app=express();
const authroutes=require('./routes/authroutes');
const postroutes=require('./routes/postroutes');
const cookieParser=require('cookie-parser')
const cors=require('cors')

app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}));
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())



app.use('/api/auth',authroutes);
app.use('/api/post',postroutes);


module.exports=app;