// let var and const
// let a=300;
// if(true){
//     let a=23;   ///
//     console.log("inner:a=",a);
//     const b=24;
//     var c=30;

    

// }
// ///let a = 23; ❌ → This is invalid syntax
// //let (and const) must be  not used directly after if without braces.


// console.log(c);  //var is not the block scoped

// console.log(a);   // both are differnet in output because let is block scoped;













console.log(addOne(4));      // it run successfully and give 5
function addOne(num){
    return num+1;
}
/// if we call addTwo (4) it give me error because it should be initialized first before it used 
// addTwo(4);//Cannot access 'addTwo' before initialization
let addTwo=function(num){
    return num+2;
}
