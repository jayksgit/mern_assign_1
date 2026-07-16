const http = require("http");
const PORT = 8000
const server = http.createServer((req, res) => {
   res.setHeader("content-type", "text/html");
   res.setHeader('Access-Control-Allow-Origin', '*');

   if (req.url == "/gethello") {
      res.end("Hello NodeJS!!")
   }

})
server.listen(PORT, (err) => {
   console.log(`Server : Listening on ${PORT}`)
})