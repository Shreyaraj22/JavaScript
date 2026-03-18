let mainElement=document.querySelector(".main")
//  console.log(mainElement)
// console.log(mainElement.children)
// console.log(mainElement.children[0])
// console.log(mainElement.children[1])
// console.log(mainElement.children[2])
    
// shortcut for loop  - chlidren pe direct work krega
    // for(let v of mainElement.children){
        //  console.log(v)
    // wrong  ans
        //  console.log(v.innerHTML) 
        //  console.log(v.innerText)
    // }

    //HTML collection pe forEach direct work not possible
    // children pe direct use ke liye for loop
    // children pe forEach use krna h toh as array me convert kke forEach use lo 
    // Array & forEach 
//     Array.from(mainElement.children).forEach((items) =>{
//         console.log(items.innerHTML)
//         //10.14 timimg 
//     }
// )

//UPWARD
let btnElement = document.querySelector("button")
// console.log(btnElement)
// console.log(btnElement.parentElement)
//console.log(btnElement.closest("div").parentElement)    

//SIDEWAY - PREVIOUS /NEXT CHILD
// console.log(btnElement.previousElementSibling)
console.log(btnElement.nextElementSibling)
