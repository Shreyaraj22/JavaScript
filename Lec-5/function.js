//1. Simple function 
// function DisplayData (){
//     console.log("welcome");
// }
// DisplayData();     //function call


// function sum (){
//     let a=100;
//     let b=600;
   
//     console.log(a+b);
// }
// sum();

//2 .Function with Arguments - parameter is named passed into function ,can accept multiple parameters
//userName is argument and shreya & raj is parameter
// function showName (userName){
// console.log(`welcome ${userName}`)
// } 
// showName("shreya");
// showName("raj");

//3 . with 2  arguments ,parameters
// agar num1 =10 & num2 me no value then result NaN
//number + NaN IS undefined 
//num2=1 is default value agar parameter me value n ho toh default use krega agar value ho toh parameter use krega

// function addNum (num1,num2=1){
//     console.log(num1+num2);
// }
// addNum(20,40); //60
// addNum(20); //21

//4 . with multiple parameter use (... allParams) spread operator
// function sumData(...allParams){
//     console.log(allParams)

// }
// sumData(100,10,1);

//5. return type funtion 


// function taxCal (price) {
//     return price*.10
// }
// let  productPrice = 100;

// let total = taxCal(productPrice)+productPrice;
// console.log(total);

// line 1-3 :Function taxCal define hota hai, run nahi hota.
// Line 5: productPrice = 100 set hota hai.
// Line 7: taxCal(100) call hota hai → 10 return hota hai → 10 + 100 = 110 → total = 110.
// Line 8: 110 console me print hota hai.

//6. Anonymous function - bina naam ka function ; used in event listener ,callback function  
// function ko display ke variable me store krwaya h
// const display = function () {
//     console.log( "Anon function");
// }
// display ();

//7 . Callback function is a function is passed to another function as argument an executed later.

// function addData (num1,num2){
//     return num1+num2;
// }

// function minData (num1,num2){
//     return num1-num2;
// }

// function calculate (num1,num2,callBack){
//  console.log("final call",callBack(num1,num2));
// }
// calculate(10,20,addData);

//addData  callback me gya then function call kiye toh 
//callback me addData function store hue  
//10 - num1;   20 - num2;  addData - callback me store hua  tb addData ka pura function chlaya

// 8.Arrow function a way of writting function in short
// const functionName =(para1,param2) => {

// }
// curely bracket me return use mandatory
// let add = (n,m) => {
// return n+m
// }
// console.log(add(11,9));
// arrow function bydefault return kr deta h without curly bracket
// let minus = (a,b) => a-b
// console.log(minus(50,10));

//countvowel 
// let vowelCount = "aeiouAEIOU";

// let checkVowel = (str) => {
//   let count = 0;

//   for (let v of str) {
//     if (vowelCount.includes(v)) {
//       count++;
//     }
//   }
//   return count;
// }
// console.log(checkVowel("welcometows"));

// vowelCount → vowels ki guest list
// checkVowel(str) → function jo string leta hai
// count → vowels count karne ke liye
// for (let v of str) → string ke har character pe loop
// vowelCount.includes(v) → check karta hai:
// kya current character vowel hai?
// count++ → vowel mila to count badhao
// return count → total vowels return
// console.log(...) → final result print
//  "welcometows" me vowels: e, o, e, o
//  Output: 4

//factorial
// let factorial = (x) => {
//   let fac =1;
//   for (let i=1 ; i<=x ; i++){
//     fac*=i
//   }
//   return fac
// }
// console.log(factorial(4))

//count number

// function countNum  (str) {
// console.log( str.split(" ").length)
// }
// countNum("shreya raj is a SDE")

// function countN (str) {
// return str.split(" ").length
// }
// console.log(countN("I am shreya raj"))

// let  count = (str) => {
//   console.log(str.split(" ").length)
// } 
// count("shreya is SDE")

// function countNumm (str){
// for(let v of str)
//   console.log(v)
 
// }
//  console.log(countNumm("shreyaraj "))

// function countWord (str){
//   let wordC=1
//   for (let v of str){
//     if (v=" "){
//       wordC++
//     }
//   }
//   return wordC
  
// }
// console.log(countWord("shreya is sde"))