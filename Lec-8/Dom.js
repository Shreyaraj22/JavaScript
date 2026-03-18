// let a = prompt("Enter your age");
// if ( a>=18){
//     alert("You can Vote")}
//     else{
//         alert("you can not vote ")
//     }

// function add (a,b){
// sum=a+b
// console.log(sum)
// }
// add(12,4)

//innerHTML return sets of HTML
//innerText  return  only text
// getElementById
// let headingElement = document.getElementById("heading");
// console.log(headingElement);
// console.log(headingElement.innerHTML);
// console.log(headingElement.innerText);

// let paraElement = document.getElementById("para");
// console.log(paraElement);
// console.log(paraElement.innerHTML);
// console.log(paraElement.innerText);

// let inputElementName = document.querySelector("#name");
// console.log(inputElementName);  
// console.log(inputElementName.type);  
// console.log(inputElementName.placeholder); 
//  inputElementName.placeholder="Enter Your Name";   //placeholder text update

//  let allLiElement = document.querySelectorAll("li")
//  console.log(allLiElement);
//  console.log(allLiElement.innerHTML);
//   console.log(allLiElement[0].innerHTML);
//     console.log(allLiElement[1].innerHTML);
//       console.log(allLiElement[2].innerHTML);


// let inputElementPassword = document.querySelector("#password")
// let inputElementbtn = document.querySelector("#btn")

// function showHidePassword(){

//     if(inputElementbtn.innerHTML == "show"){
//         inputElementPassword.type = "text"
//         inputElementbtn.innerHTML = "hide"
//     }
//     else{
//         inputElementPassword.type = "password"
//         inputElementbtn.innerHTML = "show"
//     }

// }

// let inputstylebtn = document.querySelector("#stylecss")
// inputstylebtn.addEventListener("click",()=>{
//     alert("style missing")
// })

//DARK LIGHT MODE
let darkbtn = document.querySelector("#dark");
let lightbtn = document.querySelector("#light");

darkbtn.addEventListener("click",()=>{
    document.body.style.background="black"
    document.body.style.color="white"
})

lightbtn.addEventListener("click",()=>{
    document.body.style.background="white"
    document.body.style.color="black"
})