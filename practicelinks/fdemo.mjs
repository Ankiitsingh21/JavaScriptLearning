//import { writeFile } from 'fs';
import {readFile,writeFile} from 'fs/promises';


//console.log(import.meta.url)
const filePath = new URL('./index.html', import.meta.url);
let contents = await readFile(filePath, {encoding:'utf8'})
console.log(typeof contents)

const data ={
    title:'mycustomtitle',
    body: 'custom body'
}

for(const[key,value] of Object.entries(data)){
    contents=contents.replace(`[${key}]`,value)
}

await writeFile(new URL('./index.html',import.meta.url),contents);
//console.log(contents);