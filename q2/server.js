const static = require("node-static");
const http = require("http");

const fileServer = new static.Server("./q2/static");

var server = http.createServer((req, res) => {
    req.addListener('end', () => {
        fileServer.serve(req, res);
    }).resume();
}).listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});