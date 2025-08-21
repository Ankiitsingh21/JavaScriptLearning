let name ="ankit";
function greet()
{
    console.log("greetings!",name);
    var x=10;
    function tes()
    {
        console.log(x);
    }
    tes();
    console.log(x);
}
//console.log(x);
function fun()
{
    console.log("have fun!",name);
}
greet();
fun();
