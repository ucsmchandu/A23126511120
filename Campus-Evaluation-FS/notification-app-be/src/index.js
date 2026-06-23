const express=require('express')
const cors=require('cors')


const app=express();

app.use(cors('*'));

app.get('/check',async(req,res)=>{
    res.send("i am working fine.");
})


app.listen(3000,()=>{
    console.log("server running on 3000 port.")
})