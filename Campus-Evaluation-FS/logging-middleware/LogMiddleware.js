
const Log=async(stack,level,logPackage,message)=>{
    try{
        const API="http://4.224.186.213/evaluation-service/logs"
        const token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ1cHB1Y2hhbmRyYXNhaW1haGVzaC4yMy5pdEBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIxOTM3MDMsImlhdCI6MTc4MjE5MjgwMywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImIxYmU4YWU4LWMxMmEtNDRkNC1hODExLWVkNjg4ZmU2NmEwYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InVwcHUgY2hhbmRyYSBzYWkgbWFoZXNoIiwic3ViIjoiNzUzNzM0ZTItYjBkMC00ZmVkLWE0N2UtNTY0OTQyYzAxMGZmIn0sImVtYWlsIjoidXBwdWNoYW5kcmFzYWltYWhlc2guMjMuaXRAYW5pdHMuZWR1LmluIiwibmFtZSI6InVwcHUgY2hhbmRyYSBzYWkgbWFoZXNoIiwicm9sbE5vIjoiYTIzMTI2NTExMTIwIiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiNzUzNzM0ZTItYjBkMC00ZmVkLWE0N2UtNTY0OTQyYzAxMGZmIiwiY2xpZW50U2VjcmV0IjoiYVVLdnVwelF0SE1UUnZRZCJ9.dxQa5yAT2tB_1nnAvBVFPwI3nageC1C9jQ8Ik5EeZhY"
        const res=await fetch(API,{
            method:"POST",
            headers:{
                "Authorization":`Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body:JSON.stringify({
                stack,level,package:logPackage,message
            })
        })

        if(!res.ok){
            throw new Error("error at logging middleware!");
        }
        const result=await res.json();
        console.log("logging information: ",result);
    }catch(err){
        console.log(err);
    }
}

module.exports=Log;