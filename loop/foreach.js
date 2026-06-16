let coding=["js","cpp","rb","py","java"]
// coding.forEach(function(item){
//     setTimeout(()=>{
//         console.log(item)
        

//     },3000)
// })
// coding.forEach(printMe)  /// only reference need for printing the  
// function printMe(item){
//     console.log(item)
// }


// we have three type of parameter  in foreach ke function ke ander 
// coding.forEach((item,index,arr)=>{
//     console.log(`at index ${index} the value is ${item} in the arr [${arr}]`)
// })
// //forEach method does not return any type of value
// let values=coding.forEach((item)=>{
//     return item;
// })
// console.log(values) // undefined
  


//////////////////filter method
let nums=[1,2,3,4,5,6,7,8,9]
// let newNums=nums.filter((num)=>num>5)
// console.log(newNums)
 let newNums=nums.map((num)=>num+2)
 console.log(newNums)




 ///++++++++++++++++ chaining    nums.map().map().filter() and so on


 // reduce method

 const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15
