const fs = require('fs');
const transformStream = require('stream')
let filestream=fs.createReadStream(__dirname+"/streaminput.txt");
let outputStream=process.stdout;

//readable.pipe(writestream)
let middleStream=new transformStream.Transform({
    transform(chunk , encoding, nextCB){
         let modifyChunk=chunk.toString().toUpperCase();
         this.push(modifyChunk);
         setTimeout(nextCB,1000);
    }
});
//filestream.pipe(outputStream);
let newreadablestream=filestream.pipe(middleStream);
newreadablestream.pipe(outputStream);