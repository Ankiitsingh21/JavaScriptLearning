//using http module (inbuilt given by node) we can setup a basic server
const http = require('http');
const PORT = 3000; 
/**
 * Http module contains a function called as create server
 * this createServer function takes a callback as the input
 * Now inside the callback we get two arguments 
 * -> request  => this argument contains all the details about the incoming req
 * -> response =>this argument contains functions using which we can prepare the reponses
 * the createserver function returns us the server object 
 */


const server=http.createServer(function exc(request,response){
    console.log(request.method);
    if(request.url=='/home'){
        response.end("welcome to home");
    }
    else if(request.url=='/faq'){
        response.end("list of faq");
    }
    else{
        response.end("Hello world");
    }
    //response.end("Hello world");
});

server.listen(PORT,function process(){
    //once the server has started then this callback is executed
    console.log("server started on port ", PORT);
}); 