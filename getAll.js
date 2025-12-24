const http = require('http');

const server = http.createServer((req,res) => {
    const {method, url} = req;

    if (method === 'GET' && url === '/all'){
        res.writeHead(200,{'Content-Type': 'text/plain'});
        res.end("This is a sample server with get method")
    }
})

server.listen(3001, () => {
    console.log("Server is listening on port 3001");
})