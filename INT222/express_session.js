const express = require('express');
const session = require('express-session');

const app = express();
const PORT = 5000;

app.use(session({
    secret:'mysecretkey',
    resave:false,
    saveUninitialized:true,
    cookie:{secure:false}
}));

app.get('/set-session',(req,res)=>{
    req.session.username = 'Shivang';
    res.send('Session data set!');
});

app.get('/get-session',(req,res)=>{
    if(req.session.username){
        res.send(`Hello ${req.session.username}`);
    }else{
        res.send('No session data found.');
    }
});

app.get('/logout',(req,res)=>{
    req.session.destroy(err=>{
        if(err){
            return res.send('Error destroying session.');
        }
        res.send('Session destroyed.');
    });
});

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});