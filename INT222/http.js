var http=require("http");
http.createServer((req,resp)=>{
    resp.write("hello world");
    resp.end();
}).listen(3000);