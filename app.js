const express = require('express')

const app=express()

app.get('/',(req,res)=>{
    res.send("this is from express")
})

app.get('/home',(req,res)=>{
    res.send("this is from express home page")
})

app.get('/profile',(req,res)=>{
    res.send("this is from express profile page")
})

app.listen(3000,()=>{
    console.log("port is running on 3000")
})