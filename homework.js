function checkDirection(val)
{
    if(val<0)
    {
        return "left";
    }
    else
    {
        return "right";
    }
}
let x=checkDirection(10);
console.log(x);