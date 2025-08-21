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


//let reponse=fetch("www.datadrive.com");
//let filename=writefile(reponse);
//let upload=uploadData(filename);
//let downloadpromise=fetch("www.google.com");
//downloadpromise.then(function processDownload(value){
//     console.log("download promise fullfiled");
// let writePromise=writefile(value);
// writePromise.then(function proccesswrite(value){
//    console.log("writing of file completed");
//    let uploadPromise=uploadData(value);
//    uploadPromise.then(function processDownload(value){
//        console.log("uploaded");
//        console.log(value);
//    })
// })
//
//})
let downloadpromise=fetch("www.google.com");
downloadpromise
.then(function processDownload(value){
    console.log("downloading done with following value");
    return value;
})