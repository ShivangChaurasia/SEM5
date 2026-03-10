const{pipeline}=require("node:stream/promises");
const fs=require("node:fs");
const zlib=require("node:zlib");

async function run(){
    await pipeline(
        fs.createReadStream("archieve.tar"),
        zlib.createGzip(),
        fs.createWriteStream("archieve.tar.gz"),
    );
    console.log("pipeline suceeded.");
}
run().catch(console.error);
