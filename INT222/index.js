const { get } = require("lodash");
const { MongoClient } = require("mongodb");
const { mongo } = require("mongoodb")
const url="mongodb+srv://admin:27017";
const database="LPU";
const client=new MongoClient(url);

async function main(){
    let result=await client.connect();
    let db=result.db(database);
    let collection=db.collection("students");
    let collection1=db.collection("node");
    let response=await collection.find({}).toArray();
    let response1=await collection1.find({}).toArray();
    console.log(response1);
    console.log(response);
}
getData();