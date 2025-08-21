const axios = require('axios').default;

//axios.get('http://www.omdbapi.com/?i=tt3896198&apikey=327c277a').then((response) => {
//    console.log(response.data)
//});

async function fetch(){
    const response = await axios.get('http://www.omdbapi.com/?i=tt3896198&apikey=327c277a');
    console.log(response.data);
}
fetch();