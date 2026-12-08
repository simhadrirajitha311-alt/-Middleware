const express=require('express');
const app=express();
const PORT = 3000
app.use(express.json());
app.use((req,res,next)=>{
    console.log('${req.method}${req.url}');
    next();
});
app.get('/',(req,res)=>{
    res.send('Welcome to express middleware Lab');
});
app.get('/students',(req,res)=>{
    res.json([
        {
            id:1,
            name:"Rajitha"
        },
        {
            id:2,
            name:"Princey"
        }
    ]);
});
app.post('/students',(req,res)=>{
    const student=req.body;
    res.status(201).json({
        message:"Student Added Successfully",
        student
    });
});
app.get('/error',(req,res,next)=>{
    const err=new Error("Something went wrong");
    next(err);
});
app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).json({
        success:false,
        message:err.message
    });
});
app.listen(3000,()=>{
    console.log("server running with 3000");
});