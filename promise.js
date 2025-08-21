//how can we write the function to download some data from url and not use callback
function fetch(url){
      return new Promise(function (resolve,reject){
            console.log("statrted fetching from",url);
            setTimeout(function process(){
                let data ="dummy data";
                console.log("completed fetching the data");
                //we need to return the data//TODO
                resolve(data);
            },4000);
      });
}


function fetch1(url)
{
    return new Promise(function process(resolve,reject){
         console.log("downloaded started");
         setTimeout(function process(){
            let data ="data";
            console.log("download completed");
            resolve(data);
         },2000);
    });
}


function fetch(url){
    return new Promise(function (resolve,reject){
          console.log("statrted fetching from",url);
          for(let i=0;i<1000000;i++){


          }
          console.log
        resolve("ankit");
    });
} 