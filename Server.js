const http = require('http');
const fs = require('fs');

const PORT = 3000;

const server = http.createServer((req, res) => {

if (req.url === "/") {

fs.readFile("index.html", (err, data) => {

if (err) {
res.writeHead(500);
res.end("Error loading page");
return;
}

res.writeHead(200, {"Content-Type": "text/html"});
res.end(data);

});

}

else if (req.url === "/api") {

const student = {
name: "Rama Odeh",
studentId: "12400576"
};

res.writeHead(200, {"Content-Type": "application/json"});
res.end(JSON.stringify(student));

}

else {

res.writeHead(404);
res.end("Page Not Found");

}

});

server.listen(PORT, () => {
console.log("Server running on port 3000");
});