function todo(task)
{
    console.log("STart of to do");
    setTimeout(function fun(){
        console.log("Completed",task);
    },2000);
    task="asd";
    console.log("end of to do");
}
console.log("Starting");
todo("assignments");
console.log("Ending");
