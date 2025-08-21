function fetchcustom(url,fn)
{
    console.log("downloading started",url);
    setTimeout(function process(){
        console.log("download completed");
        let response="data";
        fn(response);
        console.log("end downloading");  
    },5000);
}


function writeFile(data,fn)
{
    console.log("started writing data",data);
    setTimeout(function process(){
        console.log("Writing completed");
        let filename ="output.text";
        fn(filename);
        console.log("end writing");  
    },4000);
}


function uploadFile(filename,newurl,fn){
    console.log("upload started",filename);
    setTimeout(function process(){
        console.log("file uploaded",filename,"uploaded successfuly",newurl);
        let uploadResponse="success";
        fn(uploadResponse);
        console.log("end uploading");  
    },2000)

}



fetchcustom("www.google.com",function downloadcallback(response){
    console.log("Downloaded response is ",response);
    writeFile(response,function writecallback(filenamerespone){
        console.log("new file written is ",filenamerespone);
        uploadFile(filenamerespone,"ww.drive.google.com",function uploadCallBack(uploadResponse){
            console.log("successfuly uploaded",uploadResponse);
        })
    })
});