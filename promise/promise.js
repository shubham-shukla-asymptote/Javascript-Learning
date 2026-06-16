// // let promiseOne = new Promise(function (resolve, reject) {
// //     //do an async task 
// //     // DB calls cryptography,network
// //     setTimeout(function () {
// //         console.log('promise one run')
// //         resolve()
// //     }, 1000)
// // })
// // promiseOne.then(function () {
// //     console.log('promise consumed!')
// // })


// // // we can write  without holding into varible

// // // when we have to recieve data from network 
// // let promisetwo = new Promise(function (resolve, reject) {

// //     setTimeout(function () {
// //         console.log('promise one run')
// //         resolve({ "username": "shubham ", "Email": "chai@example.com" })
// //     }, 1000)
// // })
// // promisetwo.then(function (user) {
// //     console.log(user)
// // })
// // let promiseThree = new Promise((resolve, reject) => {
// //     setTimeout(() => {
// //         let error = true;
// //         if (!error) {
// //             resolve({ "username": "shubham ", "Email": "chai@example.com" })
// //         }
// //         else {
// //             reject('Error! Detected')
// //         }
// //     }, 1000)

// // })
// // promiseThree.then((user) => {
// //     console.log(user)
// // }).catch((error) => {
// //     console.log(error)
// // })


// let promiseFour= new Promise((resolve, reject) => {
//     setTimeout(() => {
//         let error = true;
//         if (!error) {
//             resolve({ "username": "shubham ", "Email": "chai@example.com" })
//         }
//         else {
//             reject('Error! Detected')
//         }
//     }, 1000)

// })
// promiseFour.then((user) => {
//    return user.username;
// }).then((username)=>{
//     console.log(username)
// }).catch((error) => {
//     console.log(error)
// }).finally(function(){
//     console.log('either Resolved or rejected')
// })


// let promiseFive= new Promise((resolve, reject) => {
//     setTimeout(() => {
//         let error = true;
//         if (!error) {
//             resolve({ "username": "javascript ", "password": "chai@" })
//         }
//         else {
//             reject('Error! Detected')
//         }
//     }, 1000)

// })
// // async function consumePromise(){
// //     const response=await promiseFive;
// //     console.log (response)
// // }
// // give error UnhandledPromiseRejection

// async function consumePromise(){
//   try{const response=await promiseFive;
//   console.log (response)}
//   catch(error){
//       console.log(error)
//   }
//  }
//  consumePromise();



//  async function getAllUsers(){
//     const response=await fetch('https://jsonplaceholder.typicode.com/users')// type of response is string
//     let data= await response.json(); // there might a await in this line because converting to json also take time 
//     console.log(data) // fetch give us a promise as an output
//  }
//  getAllUsers();


//by  then().catch() same work as above 

fetch('https://jsonplaceholder.typicode.com/users').then((response)=>{
    return response.json()
}).then((data)=>{
    console.log(data)
}).catch((error)=>{
    console.log(error)
})

fetch('')