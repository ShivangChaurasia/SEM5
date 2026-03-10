// const math = require("./math");
// console.log(math.add(3,5));
// console.log(math.multiply(3,5));

// const lo = require('lodash');
// const num = [1,2,3,4,5,6];
// console.log(lo.reverse(num));

var express = require("express");
var http = require("http");
var app = express();

app.get("/", (req, resp) => {
    console.log("Hello from express");
    resp.writeHead(200, { "Content-Type": "text/plain" });
    resp.write("Hello from Coder");
    resp.end();
});

app.listen(5000);
