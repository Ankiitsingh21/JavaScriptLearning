function fun(inputstring,fn){
    let output=inputstring.split(',');
    console.log(output);
    for(let i=0;i<output.length;i++)
    {
        fn(output[i]);
    }
}




fun("name:ankitsingh,subject:cse",function process(ip){
   let arr=ip.split(":");
   console.log("{",arr[0],"->",arr[1],"}");
});  