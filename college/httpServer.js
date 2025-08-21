const http = require('http'); 


const server = http.createServer((req, res) => { 
res.end('Hello, MERN World!'); // Sending response body 
}); 


server.listen(3000, () => { 
console.log('Server is running at http://localhost:3000'); 
}); 