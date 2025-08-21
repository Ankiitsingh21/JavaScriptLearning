function a(name)
{
    return function b(){
        console.log(name);
    }
}
let x = a("ankit");
console.log(x);
x();
function test()
{
    for(var i=0;i<3;i++)
    {
        console.log(`i: ${i}`);
    }
}
test()