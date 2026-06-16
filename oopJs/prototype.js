// let arr=["rohit","shubhman"]
let myHeros={
    "rohit":"pull shot",
    "rahul":"flick",
    print:function(){
        console.log(this);//{ rohit: 'pull shot', rahul: 'flick', print: [Function: print] }
    
        console.log(`${this}`)//[object Object]
    }
}
myHeros.print();
// Object.prototype.shubham=function(){
//     console.log(`shubham is present`);
    
// }
// arr.shubham();
// arr.shubham(); // both have access of this method

// prototypeInheritance


// let user={
//     name:"chai",
//     isLoggedIn:true
// }
// let teacher={
//     makeVideo:true
// }
// let teacherSupport={
//     isAvailable:true
// }
// let TAsupport={
//     jsAssignment:true,
//     __proto__:teacherSupport // now TAsupport can acces property of teacherSupport
// }
// // teacher.__proto__=user


// // modern syntax
// Object.setPrototypeOf(teacher,user)// this is the modern syntax
// console.log(teacher.isLoggedIn)


// let userName="chaiAurCode                  "
// console.log(userName.length)
// String.prototype.trueLength=function(){
//     console.log(`${this}`)// chaiAurCode  //console.log(`${obj}`) → object ko string me convert karta hai using toString().
//     console.log(this)  //[String: 'chaiAurCode                  ']
    
//     console.log(`trueLength is:${this.trim().length}`)
// }
// userName.trueLength(); ///JavaScript method call ke time primitive ko temporarily String object me wrap kar deta hai (autoboxing).