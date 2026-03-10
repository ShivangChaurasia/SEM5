// Develop a interactive Server by which user can calculate few Statistics, (Sum, Average, maximum).

const express = require('express');
const app = express();

app.use(express.json())
let arr = []
function Sum(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum;
}

function Average(sum,arr){
    return sum/arr.length;
}


function Max(arr){
    let max = arr[0];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}


app.get('/', (req,res)=>{
    try{
        const numbers = req.body.numbers;
        for(let i=0;i<numbers.length;i++){
            arr.push(Number(numbers[i]));
        }
        let sum = Sum(arr);
        let average = Average(sum,arr);
        let max = Max(arr);
        console.log(sum,average,max);
        res.json({sum,average,max});
    }
    catch(err){
        res.send("Unable to Perform Operations");
    }
})

app.listen(3000, ()=>{
    console.log('Server is running at 3000');
})



























