//Mouse Event - click(single) ,dbclick(double click),contextmenu(right click),mouseenter,mouseleave,mousemove(movement),mousedown(pressed),mouseup(released)
// target tells click hone wala part trigger ho like if h1 pe click then wo console if p then p and so  on....


// let mainElement = document.querySelector(".main")


// mainElement.addEventListener("mouseenter",() =>{
//     mainElement.style.background="green"
// })
// mainElement.addEventListener("mouseleave",() =>{
//     mainElement.style.background="red"
// })

// mainElement.addEventListener("contextmenu",()=>{
//     console.log("welcome")
// })
// mainElement.addEventListener("dblclick",()=>{
//     mainElement.style.background="pink"
// })

//keyboard press event listener  - keydown , keyup, keypress

//form event listener -  submit ,change [select,checkbox], input [mannual value enter] , focus [input gets focus] ,blur [input loses focus]

//window / document event listener  - load ,scroll , resize 
// window.addEventListener("load",()=>{
//     mainElement.style.display="block"
// })

//clipboard event listener - cut ,copy,paste


//EVENT OBJECT -  the browser send an object to event handler with information(details) about what happened 

//its a object provide by browser

// let mainCont = document.querySelector(".main1")
// mainCont.addEventListener("click",(e)=>{
// console.log(e)          // pointer
// //to check event type  [button click then  event type is click] 
// console.log(e.type)    // click
// //target tells which part is triggered if click on button then it show that
// console.log(e.target)  //button code line
// //current target is div - pura div triggered
// console.log(e.currentTarget)
// })

//EVENT DELEGATION - target use krne pe kis specific tag ko trigger ,parent se child tk pahuchne 
//  ye chla parent pe lekin child trigger hua kre  like if on h then only h ,p then p and button then button only 

let mainCont = document.querySelector(".main1")
mainCont.addEventListener("click",(e)=>{
    console.log(mainCont.tagName);
    if (e.target.tagName=="BUTTON"){
    alert("Hello Shreya!")}  
})

//EVENT BUBBLING WITH stopPropagation -- jb v click ho rha child ke saath parent v trigger ho ja
//  rha isko rokne ke liye use e.stopPropagation div pe sub child click pe only that  




