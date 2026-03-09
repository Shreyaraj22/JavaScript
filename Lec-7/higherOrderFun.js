//A Higher Order Function is a function that takes another function as an argument or returns a function.

// Types of Higher Order Functions:
// [ i ] Functions that take other functions as arguments
// arr.map(function(item) {
//   return item * 2;
// });

// [ ii] Functions that return functions
// function outer() {
//   return function inner() {
//     console.log("Hello");
//   };
// }

// map → modify
// filter → select
// reduce → combine
// forEach → loop

1 // map() -  return new array by transforming each element of an existing array using callback function
//It does not modify original array

//element number will be same here 4  
// let l=[10,20,30,40];
// l.map( (v,i) =>{
//     console.log(v,i)
// })

//square of number
// let n=[2,3,4,5,6];
// let square = n.map( v=> v**2)
// console.log(n)
// console.log(square)

2  //filter() - creates a new array with all elements that pass a condition specified in callback function
// Sirf true wale elements aate hain
// let age =[15,17,18,20,22,25];
// let adult=age.filter(a => a>=18)
// console.log(adult)

// let number =[4,7,8,15,20,40,55];
// let even= number.filter( (value) =>{
// if (value%2==0)
//    return true
// })
// console.log(even)

// same code in short
// let number =[4,7,8,15,20,40,55];
// let even= number.filter( (value) => value%2==0)

// console.log(even)

3 // reduce () - it combines all value in a array into single value
// reduce((accumulator, currentValue) => {}, initialValue)
// total → accumulator (result ko hold karta hai)
// num → current element
// 0 → initial value of total
// let l = [10,20,30,40]
// let total = l.reduce((sum,value) => sum+value,0)
// console.log(total);

4 // find() returns 1st element in array that satisfies a given condition in callback  ( matching value return)
// let n = [23,55,77,50,99]
// let even = n.find((value) =>value%2==0)
// console.log(even)

5 // forEach() runs a function once for every element in an array - but does not return anything 

// let name = [
// {
//      fullName : "shreya raj",
//      age : 20
// },
// {
//      fullName : "shrey raj",
//      age : 21
// },
// {
//      fullName : "shre raj",
//      age : 22
// }
// ]
// name.forEach( (obj,index) => {
//     console.log(index,obj.fullName,obj.age)
// })


//PRACTISE
// double
// let n = [1,2,3,4];
// let double = n.map( (n) => n*2)
// console.log(double)

//even number
// let m = [2,3,4,5,6]
// let even = m.filter( (v) => v%2==0)
// console.log(even)

//first student with less than 35
// const student = [
//     {
//         s1:"amit",
//         marks: 17
//     },
//      {
//         s1: "riya",
//         marks: 33
//     },
//      {
//         s1: "rahul",
//         marks: 50
//     }
// ]
// let failed = student.find ((v)=>(v.marks<35))
// console.log(failed)