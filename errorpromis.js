function fetch(url){
    return new Promise(function (resolve,reject){
        console.log("starting downloading from",url);
        setTimeout(function process(){
         let data="dummy data";
         console.log("download completed");
         reject(data);
         resolve(data);
        },2000);

    });
}

let x=fetch("www");
x.then(function success(value){
    console.log("success");
},function err(err){
    console.log("error",err);
});