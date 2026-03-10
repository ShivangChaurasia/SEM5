const {MongoClient}=require("mongodb");
const uri="mongodb://localhost:27017";
const client=new MongoClient(url);
async function run(){
    try{
        await client.connect();
        console.log("Connected to Mongodb");

        const db=client.db("LPU");
        const users=db.collection("students");

        //CREATE
        await users.insertOne({name:"John",age:25});

        //Read
        const allUsers=await users.find().toArray();
        console.log("Users:",allUsers);

        //update
        await users.updateOne(
            {name:"John"},
            {$set:{age:26}}
        );

        //delete
        await users.deleteOne({name:"John"});
    }catch(error){
        console.error(error);
    }finally{
        await client.close();
    }
    }

run();