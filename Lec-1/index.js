document.write("WELCOME");

let myName= "shreya";
console.log(myName);

let val=10;
console.log(`The value is : ${val}`)

let num = 15;
console.log (num,typeof(num));

let my = "shre";
console.log(my,typeof(my));

let h = true;
console.log(h,typeof(h));

let fl=0.75;
console.log(fl,typeof(fl));
console.log(true+fl);

let n=null;
console.log(n,typeof(n));

// array ka typeof 'object' 
let arr= [1,2,3,4];
console.log(arr,typeof(arr));

// object ka typeof 'object'
let obj = 
{
    fName:"shre",
    lName: "raj"
}
console.log(obj,typeof(obj));;

//function v object hota h
function  showdata(){
   
}
 console.log(typeof(showdata));
 
 
 function add () {
 let a=5;
 let b=5;
 add=a+b;
 console.log(add);
 }

 let number =10;
 console.log(number*"10");
//   numbers string * me implicit se convert number  kr deta h
console.log(number+"10");
//  + me implicit convert nhi krta append krta h baaki sb me convert kr deta
console.log(number-"5"); 
// " " me sirf number hi hona chaiye
console.log("hello"-20);
//NaN

 let num1= Number(prompt("enter the value :"));
 console.log(num1,typeof(num1));   //string h typeof so we use parseInt ye convert to  number
 //  agar float hoga phir v base number degA THEN USE parseFloat  [Number] dono show krege number float 

