let formElement =document.querySelector(".formSection form")
// console.log(formElement)

let userData =[]

formElement.addEventListener("submit",(event)=>{
                                                     //console.log(event.target)
    let userName =event.target.userName.value;
    let userEmail=event.target.userEmail.value;
    let userPhone=event.target.userPhone.value;

//data object form me store
let userObject={
    userName,
   userEmail,
   userPhone
}
//checking email already ho then alert show else add email
let checkMail=userData.find((item) => item.userEmail==userEmail)
   if(checkMail){
      alert("Email Already Exits")
   }
   else {
         userData.push(userObject)
      }
//console.log(userData)
// console.log(userObject)
 userData.push(userObject)

 console.log(userData)


//  console.log(userName,userEmail,userPhone)                                                
    event.preventDefault()  //page refresh stop
    event.target.reset()    //form empty
 })







// let body =document.querySelector("body")
// body.addEventListener("contextmenu",(e)=>{
//     e.preventDefault() 
// })