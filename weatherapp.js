const express= require('express');
const axios = require('axios');
const app = express();
const port = 3000;

app.get('/weather', async(req,res) => {
    try{
        
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=London,uk&APPID=6e4eccc281fdbdffeeb4527b57e1d8c0`);
        const weather = response.data;
        console.log(weather);
        res.send({
            "city": weather.name,
            "temperature": weather.main.temp,
            "description": weather.weather[0].description
        });
        
    }
    catch (error) {
        console.error('Error fetching data:', error.message);
        res.status(500).send('Error fetching weather data');
    }
});

app.listen(port,() => {
    console.log(`Example app listening at http://localhost:${port}`);});