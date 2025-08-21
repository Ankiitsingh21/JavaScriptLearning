const express = require('express'); 
const app = express(); // Initializing an Express app 


app.get('/', (req, res) => { 
res.send('Hello, MERN World from Express!'); 
}); 


app.listen(3000, () => { 
console.log('Server is running at http://localhost:3000'); 
}); 