const http = require("http");
http.createServer(async (req, res) => {
    if (req.url == "/google") {
      const response = await fetch("https://www.google.com/");
      res.setHeader("Content-Type", "text/html");
      const data = await response.text();
      res.end(data);
    }
  })
  .listen(3000, () => {
    console.log("Server Listening at 3000");
  });
