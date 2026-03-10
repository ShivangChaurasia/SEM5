// let a = 10;
// var s = "React JS";
// console.log(a,s);
// const arr = [10,20,30,40];
// const arr1 =[100,200,300,400];
// const arr2 = arr.concat(arr1);
// // for(let i=0; i<arr.length;i++){
// //     console.log(arr[i]);
// // }

// arr2.forEach(element => {
//     console.log(element);
// });



// //  var and let in the loop
// for(var i=0; i<5;i++){
//     console.log("Inside loop",i);
// }
// console.log("Outside loop"); 

// // const in the loop
// for(const i=0; i<5;i++){
//     console.log("Inside loop",i);
// }
// console.log("Outside loop"); 

// // creating object using const and modifying the properties of the object
// const obj = {
//     name:"Shivang",
//     age:20,
//     city:"Indore"
// }
// console.log(obj);

// obj.age = 21;
// obj.city = "Bhopal";
// console.log(obj);




// let arr = ["Apple","Banana","Grapes"];
// let res = arr.every((item) => {
//     return item.toLowerCase()[0] === 'a';
// });
// console.log(res);


// for(var i=0;i<0;i++){
//     console.log("value inside the var: "+i)
// }
// console.log("val in")



// const person={
//     name:"rahul",
//     rollno:20
// }
// console.log("before :",person);
// person.rollno=20;
// console.log("after modification:",person);
// console.log(a); //horistic behaviour
// let a=10;   // replace by var it will give undefine;

const students1 = [
    { id: 1, name: "Riya" },
    { id: 2, name: "Aarav" }
];

const students2 = [
    { id: 3, name: "Mira" },
    { id: 4, name: "Arjun" }
];

// ✅ Method 1: Using concat()
const allStudents = students1.concat(students2);
console.log(allStudents);

// ✅ Method 2: Using spread operator (...)
const mergedStudents = [...students1, ...students2];
console.log(mergedStudents);


// every function 
// give value in boolean form
// let arr1=[2,4,6,8];
// let res=arr.every((ele)=>(
//     ele%2==0;
// ));
// console.log(res);


// filter method
// const numbers = [1, 2, 3, 4, 5, 6];

// const evens = numbers.filter(num => num % 2 === 0);

// console.log(evens);

// find function
// return only the 1 element that is the first element;
// const numbers = [1, 3, 7, 8, 10];

// const firstEven = numbers.find(num => num % 2 === 0);

// console.log(firstEven);


//foreach function
//it will iterate all the value in an array but it will not give you any new array;

const fruits = ["apple", "banana", "cherry"];

fruits.forEach(fruit => {
    console.log(fruit);
});

//array.from()
// used to convert string or any other datatype into array
// indexof() return the index number
// map()
// reduce funaction()

const numbers = [10, 20, 30, 40];

const total = numbers.reduce((acc, num) => acc + num, 0);

console.log(total);


//

// destructuring // assigning each element a different variable name;
const person = {
    name: "Shivang",
    age: 21,
    city: "Delhi"
};

// Object destructuring
const { name, age, city } = person;

console.log(name); // "Riya"
console.log(age);  // 21
console.log(city); // "Delhi"


class s1{
    constructor(){
        this.name="shivang";
        this.age=21;
        this.city="Delhi";


    }
}



