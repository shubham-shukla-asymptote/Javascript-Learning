const obj=new Object(); // null object
const obj2={}; //null object
// console.log(obj);
let fruit="banana";
const play={
    cricket:"5:30",
    football:"8:30",
    TT:"10:30",
    [fruit]:"5"
}
// console.log(Object.keys(play)); /// it is give an array of keys of object
// console.log(Object.values(play));// it give us an array of the values 
// function makeUser(name,age){
//     return {
//         name,age
//     }

// }
// console.log(makeUser("shubham",20));
// for(key in play){
//     console.log(key);
// }
// for(key in Object){
//     return false;
// }

// let user={
//     name:"shubham shukla",
//     age:21,
//     hobby:"football and cricket",
//     sayHi(){
//         console.log(`Hello! ${user.name}`);

//     }

// }
// user.sayHi();
// const newUser=user; /// 
// user=new Object();
// newUser.sayHi(); // here the error comes because we use notataton to access name in the method sayHi is user.property instead of using this which point to the current object <=> when we assign the privious ibject to null after copying in new variable


// function makeUser(){
//     return{
//         name:"shubham",
//         ref:this   // in NOde js this is a global Object 
//         // in brwoser it refers to window
//     }
// }
// function makeUser(){ // this is the correct way 
//     return{
//         name:"shubham",
//         ref() {return this}   // in NOde js this is a global Object 
//         // in brwoser it refers to window
//     }
// }
// let user=makeUser();
// console.log(user.ref().name); // throw an error 
// // the correct way 



// there are two types of keys  in the object 1. string 2.symbol



// let Obj1={
//     name:"shubham",
//     age1:21,

// }
// let object={
//     user:"kartik",
//     age:21
// }
// const obj3=Object.assign(Obj1,object); // the referance same in memeory for obj3 point both obj in memory 
// console.log(obj3);
// Obj1.name="pratham";
// console.log(obj3);
// const Obj4={...Obj1,...object};    // reference on seperate memory location not point to the memory location of any of it object
// Obj1.age1=32;
// console.log(Obj4);



let a={};
let c={};

let b=a;
console.log(a==b); // 1 both are same 
console.log(a==c);// 0  both are not same
let sym=Symbol("shubham@google.com");

let obj3={
    [sym]:"shubham@google.com",
    name:"Shubham",
    ph:"not known"

    
}
console.log(obj3[sym]);
Object.freeze(sym);
obj3[sym]="shubham@chatgpt.com";
console.log(obj3[sym]);


console.log(Object.entries(obj3));//[ [ 'name', 'Shubham' ], [ 'ph', 'not known' ] ]
/// return a  arr  without symbol beacause symbol type can not get in these method like Object.keys(),Object.values(),Object.entries()


// ifyou want to direct access the values by their keys name 
let {name:m}=obj3;// you can use temperory name if keys is long    this  process is called  ( {destructuring} )
console.log(m);
