//import {readfile} from 'fs/promises';


//console.log(import.meta.url)
const filePath = new URL('./index.html', import.meta.url,'utf-8');
const data = await readFile(filePath, { encoding:})
console.log(data)