export  function linearsearch(arr,x){
    for(let i=0;i<arr.length;i++){
        if(arr[i]==x){
            return i;
        }
    }
    return NaN;
}
console.log("ending searching");
//module.exports ={
//    linear:linearsearch
//}
//export {
//    linearsearch
//}
export default function fun(){
    console.log("fun"); 
}