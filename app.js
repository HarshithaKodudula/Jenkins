const express =require('express');
const axios = require('axios');

const app = express();
const port = 3000;

app.get('/joke',async (req,res) =>{
    try{
        const response= await axios.get("https://official-joke-api.appspot.com/random_joke");
        const joke = response.data;
        console.log(joke);
        res.send({"joke":`${joke.setup} ${joke.punchline}`});

    }
    catch (error) {
        console.error('Error fetching data:', error.message);
    }
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
  });