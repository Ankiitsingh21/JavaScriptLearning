function demo2(){
    return new Promise(function process(resolve,reject){
          console.log("hi");
          setTimeout(function fun()
          {
            console.log("wooho task done");
            resolve("student ");
          },3000);
    })
}