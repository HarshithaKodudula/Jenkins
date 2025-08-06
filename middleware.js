const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;
 app.get('/greet', (req, res) => {
    const now=new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const currenttime = `${hours}:${minutes}:${seconds}`;
    res.send(
        {
            "greeting": `Hello! The current time is ${currenttime}.`
  
 });
}
    );
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});