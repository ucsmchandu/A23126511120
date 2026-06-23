const express=require('express')
const cors=require('cors')
const router=require('./routes/index')

const app=express();

app.use(cors());
app.use(express.json());
app.use('/',router);
app.get('/check',async(req,res)=>{
    res.send("i am working fine.");
})


app.listen(3000,()=>{
    console.log("server running on 3000 port.")
})