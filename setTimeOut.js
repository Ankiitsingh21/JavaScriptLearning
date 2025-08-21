setTimeout(function execute(){
    console.log("task executed");
    clearInterval(id);
},20000);
var id=setInterval(function (){
    console.log("again");
},5000);   