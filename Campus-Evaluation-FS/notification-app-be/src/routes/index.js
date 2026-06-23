const express=require('express')
const Log=require('../../../logging-middleware/LogMiddleware')

const authToken=`Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ1cHB1Y2hhbmRyYXNhaW1haGVzaC4yMy5pdEBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIxOTc0NzUsImlhdCI6MTc4MjE5NjU3NSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImIxMDA1ZTVkLWMyNjEtNDA4Ni05YTg4LTcyZmI3YTIyNmY2MiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InVwcHUgY2hhbmRyYSBzYWkgbWFoZXNoIiwic3ViIjoiNzUzNzM0ZTItYjBkMC00ZmVkLWE0N2UtNTY0OTQyYzAxMGZmIn0sImVtYWlsIjoidXBwdWNoYW5kcmFzYWltYWhlc2guMjMuaXRAYW5pdHMuZWR1LmluIiwibmFtZSI6InVwcHUgY2hhbmRyYSBzYWkgbWFoZXNoIiwicm9sbE5vIjoiYTIzMTI2NTExMTIwIiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiNzUzNzM0ZTItYjBkMC00ZmVkLWE0N2UtNTY0OTQyYzAxMGZmIiwiY2xpZW50U2VjcmV0IjoiYVVLdnVwelF0SE1UUnZRZCJ9.XVnNcp1HinncIGe0mYJk5uCxUVisZBeAOF2aDl_tl1c`

const getAllNotifications=async(req,res)=>{
    try{
        const res=await fetch("http://4.224.186.213/evaluation-service/notifications",{
            method:"GET",
             headers:{
                "Authorization":authToken,
                "Content-Type": "application/json"
            },
        })

        const data=await res.json();
        await Log("backend","info","controller","data is fetched.");
        res.status(200).json({
            data
        });
    }catch(err){
        await Log("backend","error","controller","error occoured at getALlNotifications controller");
    }
}