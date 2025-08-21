function fun(x, fn)
{
    for(let i=0;i<x;i++)
    {
        console.log(i);
    }
    fn();//calling the callback funtion passes 
}
fun(10,function log(){
    //this is the callback function
    console.log("custom logger");
})
let arr=[1,2,3,4,5];
let x=arr.map(function process(v,i){
     //v->value;
     //i->index;
     console.log(v,i);
     return v*v;
});
console.log(x);
console.log(arr);


