// objects - is collection of key value pairs.
// keys are always string, symbols; value can any data type
//key ke saath value nhi hoga toh error aayega

// let user = {
//     userName:"shreya ",
//     userPhone : "993434",
//     1:12,

// }
// console.log(user.userPhone);    //dot notation se data access
// console.log(user["userName"]);  //bracket notation
// console.log(user);               //object form 
// // console.log(user.1)           // error
// console.log(user["1"])           // number se key bnaye use this output 12 

//adding ,upadate,deleting
// user['23']
// user.age = 23;
// console.log(user.age)

// user.userPhone ="620400"
// console.log(user.userPhone)
// console.log(user)

// user['userName']= "raj"
// console.log(user)


//DESTRUCTURING
// let {userName,userPhone}=user
// console.log (userName,userPhone)

// REST ya SPREAD OPERATOR - (...) collects all the other properties that weren't picked
// let {userName,...rest}=user
// console.log(userName)
// console.log(rest) //email ke baad wala sb show hoga 

//Basic Array Destructuring
// let colors = ["red","blue","green"]
// let [firstColor,secondColor]=colors
// console.log(firstColor,secondColor)

//skipping Items
// const number=[10,20,30,40]
// const [first,...rest]=number
// console.log(first,rest)
// const [ , ,third] =number
// console.log(third)

//deep copy -  array ke saath behavior v copy hoti
// let m=[1,2,3,4,5]
// let l=m;
// console.log(l)
// console.log(m)
// //problem if l me change kiye m v change ho jata h
// l.push(6)
// //change l kiye lekin m v hua
// console.log(l)
// console.log(m)

//  shallow copy - b me change kiye sirf b change hoga sirf
// let a=[11,22,33,44];
// let b=[...a];
// b.push(55);
// console.log(a)
// console.log(b)

// first & third value 
// const scores=[90,85,88];
// const [first,third]=scores
// console.log(first,third)

//nested object destructuring
//extract city from object
// const user={
//     name:"shreya",
//     address:{
//         city:"noida",
//         pincode:"201301"
//     }
// };
// console.log(user.address.city)

// const a=[1,2];
// const b=[3,4];
// console.log(...a,...b);
// const final=[0,...a,...b,5]
// console.log(final);

