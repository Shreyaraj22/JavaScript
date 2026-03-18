 let AllQuestionList = document.querySelectorAll(".faqItems h2")
// console.log(AllQuestionList)

AllQuestionList.forEach((question,index) => {
question.addEventListener("click" ,() =>{
    // console.log(question)

AllQuestionList.forEach( (q,i) =>{
    if (i!=index) {
        q.lastElementChild.innerHTML="+"
        q.nextElementSibling.classList.remove("showAns")
    }
})
if(question.lastElementChild.innerHTML ==="+"){
    question.lastElementChild.innerHTML="-"
}
else{
    question.lastElementChild.innerHTML="+"
}
    question.nextElementSibling.classList.toggle("showAns")
})
})

