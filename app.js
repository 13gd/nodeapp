var express = require('express');
 
var app = express();//Respond with "come" for requests that hit our root "/"
app.get('/', function (req, res) {
 res.send('<marquee><h1>habibi welcome to dubai sakrabai cha nadd yeda khula hai</h1></marquee>');
});//listen to port 3000 by default
app.listen(process.env.PORT || 3000);
 
module.exports = app;
