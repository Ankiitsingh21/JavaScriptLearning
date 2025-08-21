const express=require('express');
//create and express app object by calling the express function
const app=express();
const PORT=3000;

app.get('/',function (request,response){
        response.send("hellow world");
})

app.get('/home',function(request,response){
    response.send("welcome to home");
});

app.patch('/home',function(request,response){
        response.send("this is patch request");
    });

app.listen(PORT,function process(){
   console.log("server started",PORT);
});