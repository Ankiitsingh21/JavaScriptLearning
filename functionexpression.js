
function fun()
{
    console.log("fun called");
}
function gun(ii)
{
    console.log("inside gun");
    ii();
    console.log("Leaving gun");
}
gun(function ()
{
    //console.trace();
    console.log("New function");
});
//gun(fun);
