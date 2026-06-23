const express=require('express')
const router=express.Router();
const Log=require('../../../logging-middleware/LogMiddleware')

const authToken=`Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ1cHB1Y2hhbmRyYXNhaW1haGVzaC4yMy5pdEBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIxOTk4NzMsImlhdCI6MTc4MjE5ODk3MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImZmNjhlODE2LTRiM2UtNDc4My1hZmNjLWNlNDFhMDhkZTM0ZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InVwcHUgY2hhbmRyYSBzYWkgbWFoZXNoIiwic3ViIjoiNzUzNzM0ZTItYjBkMC00ZmVkLWE0N2UtNTY0OTQyYzAxMGZmIn0sImVtYWlsIjoidXBwdWNoYW5kcmFzYWltYWhlc2guMjMuaXRAYW5pdHMuZWR1LmluIiwibmFtZSI6InVwcHUgY2hhbmRyYSBzYWkgbWFoZXNoIiwicm9sbE5vIjoiYTIzMTI2NTExMTIwIiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiNzUzNzM0ZTItYjBkMC00ZmVkLWE0N2UtNTY0OTQyYzAxMGZmIiwiY2xpZW50U2VjcmV0IjoiYVVLdnVwelF0SE1UUnZRZCJ9.II5eibrtFBePWPV_e7xlHpACgflA2nRg_s53hlMNR_Y`

const getAllNotifications=async(req,res)=>{
    try{
        const upstreamResponse=await fetch("http://4.224.186.213/evaluation-service/notifications",{
            method:"GET",
             headers:{
                "Authorization":authToken,
                "Content-Type": "application/json"
            },
        })

        if(!upstreamResponse.ok){
            await Log("backend","error","controller","failed to fetch notifications from upstream service.");
            return res.status(upstreamResponse.status).json({
                error:"Failed to fetch notifications."
            });
        }

        const data=await upstreamResponse.json();
        await Log("backend","info","controller","data is fetched.");
        return res.status(200).json({
            data
        });
    }catch(err){
        await Log("backend","error","controller","error occoured at getALlNotifications controller");
        return res.status(500).json({
            error:"Internal server error while fetching notifications."
        });
    }
}

router.get('/all/notifications',getAllNotifications);


module.exports=router;