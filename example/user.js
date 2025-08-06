const express=require("express");
const router=express.Router();
const db=require("../db");
router.get("/",async(requestAnimationFrame,res)=>{
    const [rows]=await db.query("SELECT * FROM USERS");
    res.json(res);
});

router.post("/",async(req,res)=>{
    const {name,email} =req.body;
    const {result}=await db.query("INSERT Into users (name,email) values(?,?)",[name,email]);
    res.status(201).json({id:result.inserId,name,email});
});

router.put("./id",)


