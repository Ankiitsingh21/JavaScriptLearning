
function fun(x)
{
    console.log(x+10);
    return NaN
}
 let a=fun(10);
 let b=console.log(a);
 console.log(b);
 console.log(console.log(console.log(10)) );
 console.log(11+11+"32");
 let r= 3/0;
 console.log(r);
let k=a.valueOf();
console.log(k);
function myFunction() {
    // var variable can be accessed anywhere within the function
    var myVar = 1;
  
    {
      // let variable can only be accessed within the block
      var myOtherVar = 2;
    }
  
    // var variable can be accessed after the block
    console.log(myVar); // 1
  
    // let variable cannot be accessed after the block
    console.log(myOtherVar); // ReferenceError: myOtherVar is not defined
  }
  
  myFunction();