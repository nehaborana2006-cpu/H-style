//import express from "express";
const express = require("express");
let server = express();

server.get("/",(req,res)=>{
    res.json("Hello World");
})


server.get("/health",(req,res)=>{
    res.json("OK,server is up and running....");
})

server.get("/page",(request, response) => {
    response.sendFile("./index.html", { root: __dirname});
});

server.get("/main",(req,res)=>{
    res.sendFile("./main.html", { root: __dirname});
});

server.get("/women",(req,res)=>{
    res.sendFile("./category.html", { root: __dirname});
});

server.get("/men",(req,res)=>{
    res.sendFile("./men.html", { root: __dirname});
});

server.get("/backtohome",(req,res)=>{
    res.sendFile("./main.html", { root: __dirname});
});

server.get("/product",(req,res)=>{
    res.sendFile("./product.html", { root: __dirname});
});

server.get("/product2",(req,res)=>{
    res.sendFile("./product2.html", { root: __dirname});
});

server.get("/backtohome",(req,res)=>{
    res.sendFile("./mian.html", { root: __dirname});
});


server.listen(5000, () => {
    console.log("Server started on port 5000");
})






