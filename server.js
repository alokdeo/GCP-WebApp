var http = require('http');

var handleRequest = function (request, response) {
    response.writeHead(200)
    response.end("<h1>Hello World from GAE!</h1>");
}

var server = http.createServer(handleRequest);

server.listen(8080);
