function fetch(url){
    return new Promise(function (resolve,reject){
        console.log("starting downloading from",url);
        setTimeout(function process(){
         let data="dummy data";
         console.log("download completed");
         resolve(data);
        },7000);
    });
}
function writefile(data){
    return new Promise(function (resolve,reject){
        console.log("started writing data in a file");
        setTimeout(function process(){
            console.log("File written successfuly")
         let filename=" result.text";
         resolve(filename);
        },3000);
    });
}
function uploadData(url){
    return new Promise(function (resolve,reject){
        console.log("upload started",url);
        setTimeout(function process(){
            console.log("uploaded sux=ccessfullyy")
         let result="SUCCESS";
         resolve(result);
        },5000);
    });
}



let downloadpromise=fetch("www.");
let writePromise=writefile("dummmy data");
let uploadPromise=uploadData("123");
console.log("start");
Promise.all([downloadpromise,writePromise,uploadPromise]).then(function process(value){
    console.log(value);
})