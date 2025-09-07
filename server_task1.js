
// server_task1.js
const http = require('http');

// Create server
const server = http.createServer((req, res) => {
  console.log(`Request made: ${req.url}`);

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Home Page!");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("This is the About Page.");
  } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("This is the Contact Page.");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Invalid Request!");
  }
});

// Listen on port 5000
server.listen(5000, () => {
  console.log("The NodeJS server on port 5000 is now running….");
});
