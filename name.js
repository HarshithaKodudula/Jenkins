const express=require('express');
const app=express();
const port=3000;
app.use(express.json());
 app.post('/register',(req,res)=>{
    const {name,email} =req.body;
    if(!name || !email){
        return res.status(400).send({message: "Name and email are required"});
    }
    else{
        res.send({message: `User ${name} registered successfully with email ${email}`});
    }
 })
app.listen(port,() => {
    console.log(`Example app listening at http://localhost:${port}`);
})