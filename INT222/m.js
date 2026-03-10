const express = require('express');
const app = express();
const reFilter = (req,res,next)=>{
    if(req.query.age){
        res.send("please use post method");
    }
    else if(req.query.age){
        res.send("you can't use access page");
    }
    else{
        next();
    }
}
app.use(reFilter);
app.get('/home',(req,res)=>{
    res.send("welcome to home page");
});
app.get('/user',(req,res)=>{
    res.send("welcome to user page");
});
app.get('/about',(req,res)=>{
    res.send("welcome to about page");
});
app.get('/contact',(req,res)=>{
    res.send("welcome to contact page");
});
app.listen(5000);