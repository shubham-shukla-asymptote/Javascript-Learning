// function sum(a,b){
//     if(!a && !b){
//         console.log(" enter the number in the parameter");

//     }
//     return a+b;
// }

// // if we want to pass any object to function
// function keys(anyobject){
//     const {username}=anyobject;
   
//     console.log(`${username} welcome in the ${anyobject.course} course for gate preparation`);
// }
// let courseDetails={
//     username:"shubham shukla",
//     course:"CS and IT "
// }
// keys(courseDetails);
// // you can also pass direct object
// keys({
//     username:"harshit Shukla",
//     course:" Mental Ability "

// });
 let str="shubham"
 function reverseStr(str)
 {
    return str.split('').reverse().join('');
 }
 console.log(reverseStr(str))

 let compare=(a,b)=>a-b;
 let arr=[7,8,5,3,9,1]
console.log(arr.sort(compare))