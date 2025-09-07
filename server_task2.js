
// server_task2.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  console.log(`Request made: ${req.url}`);

  if (req.url === "/" || req.url === "/home") {
    fs.readFile(path.join(__dirname, "home.html"), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error loading home.html");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
      }
    });
  } else if (req.url === "/about") {
    fs.readFile(path.join(__dirname, "about.html"), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error loading about.html");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
      }
    });
  } else if (req.url === "/contact") {
    fs.readFile(path.join(__dirname, "contact.html"), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error loading contact.html");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
      }
    });
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Invalid Request!");
  }
});

server.listen(5000, () => {
  console.log("The NodeJS server on port 5000 is now running….");
});
