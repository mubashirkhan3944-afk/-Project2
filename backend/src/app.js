const express=require('express')
const app=express();
const authroutes=require('./routes/authroutes');
const postroutes=require('./routes/postroutes');
const cookieParser=require('cookie-parser')


app.use(express.json());
app.use(cookieParser())

app.use('/api/auth',authroutes);
app.use('/api/post',postroutes);


module.exports=app;