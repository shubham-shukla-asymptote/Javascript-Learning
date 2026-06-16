// let obj={
//     sum(a,b){
//         return a+b;   
// } object in javascript is a collection of key value pair and it is mutable and it is non primitive data type
// }
// console.log(obj.sum(5,6))
// console.log(obj)

//  obj.mul=function(){
// return "hello"
// }
// // console.log(obj[mul()])
// let obj1={1:"a",2:"b"};
// let obj2={3:"3",4:"g"};
// let obj4=Object.assign({},obj1,obj2);
// const obj3={...obj1,...obj2};
// // console.log(Object.values(obj3));
// const obj5=new Object();
// obj5.name="shubham shukla";
// obj5.rollNo="1234";
// obj5.class="good";
// console.log(obj5);
// console.log(sum(2,4)); 
// try{
// let sum=function(a,b){    //it is an expression so that we can not access sum funtion before initialisation
//     return a+b;
// }}
// catch{
//     console.log(Error);
// }
// function sum(a,b){
//     return a+b;
// } ;
// let clas=prompt("enter the chearacter");
// let obj={
//     name:"shubham",

//     class:"good",
//     marks:{
//         maths:"34",
//         science:"57",
//         physics:"78"
//     }
    
// }
// console.log("name" in obj)
// let key = prompt("What do you want to know about the user?", "name"); // in terminal prompt alert or window are not defined 
// let obj=new Object();
//  function makeuser(name,age){
//     return {
//         name,age,
//         // ref:this 
//         ref(){
//             return this;

//         }

          
//     }
//  }
//  console.log(makeuser("shubham",23).ref.name);  //undefined 
// console.log(makeuser("shubham",23).ref().name);  //shubham
//  console.log(Math.trunc(makeuser("shubham",19.0000056).age));
//  function isEmpty(obj){

 
//  for(let key in obj){
//     return false;

//  }
//  return true;
// }
// console.log(isEmpty(obj));


//+++++++++++++++++++++++++++++++++++++++++++++++++symbol type

// let x=Symbol("hi");
// let y=Symbol("hello");
// let id=Symbol("hii");
// // console.log(2+3);
// let obj={

//     [id]:"symbol",
// }
// console.log(obj);
// // console.log(typeof id)
// // for(let key in obj){
// //     console.log(typeof key);
// // }
// console.log(typeof obj[id]); 



//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ cloning copying 
// let a=3;
// let b=a;
// a=5;
// console.log(b)

// let obj={
//     name:"shubham",
//     age:23,

// }
// let info={};
// for(let key in obj){
//     info[key]=obj[key];
// }
// info.name="Riya";
// console.log(obj)
// console.log(info);


//+++++++++++++++++++++++++++++++++++++++++++++ object destructuring 




// const course={
//     courseName:"Git",
//     coursePrice:"999",
//     courseInstructor:"Shubham"
// };
// const {courseInstructor: hiii}=course;
// console.log(hiii); 




// function cartitem(...num1){
//     console.log(this);//bhut badi object deta hai jisme kayi methodshote hain

//     return num1;
// }
// console.log(cartitem(200,400,500)); // it gives the output of array of numbers and this keyword gives the global object in node and browser main window object but in arrow function it gives empty object in node and browser main window object

//  console.log(this); // return empty object in node and arrow function but  browser main window object 




//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// let date=new Date();
// // console.log(date.toString())
// // console.log(date.toDateString())
// console.log(date.toLocaleDateString()
// )

// let currDate=new Date(2023,0,4,5,45);
// let date=new Date("2023-3-23");
// console.log(date.toLocaleString());
// let samay=Date.now();
// let tame=date.getTime();
// console.log(samay)
// console.log(tame)


// let obj={
//     name:"shubham",
//     rollno:12,
// }
// console.log(obj);
// obj.rollno=23;
// console.log(obj);
// let name="shubham";
// console.log(name.toUpperCase())
// console.log(name)
// let x=1.3e3;
// console.log(x)
let users=[
    {id:1,name:"shubham"},
    {id:2,name:"aryan"},
    {id:3,name:"mohit"}
]
let user=users.find(item=>item.id==1);
console.log(user.name);
console.log(users.findIndex(item=>item.id==1));
let use=users.filter(item=>item.id>1);
console.log(use.length

);
// let arr=[1,3,5,2,4];
// function compare(a,b){
// //     if (a > b) return 1; // if the first value is greater than the second
// //   if (a == b) return 0; // if values are equal
// //   if (a < b) return -1; // if the first value is less than the second
// return a-b;
// }
// console.log(arr.sort(compare)); // this will sort the array in ascending order

// let str="shubham";
// let arr=["1","shubh","shu","tut56"];
// console.log(arr.splice(2,2)); this will remove 2 element from index 2 and return the removed element in array form and original array will be modified
// let arr = ["I", "study", "JavaScript"];

// arr.splice(2, 1,"spy"); // this will remove 1 element from index 2 and add "spy" at index 2 and return the removed element in array form and original array will be modified

// console.log( arr ); // ["I", "JavaScript"]

// for(var i=0;i<3;i++){
//     setTimeout(function(){
//         console.log(i)
//     },1000)                                           //function scoped  so output is 3  3   3

// }
// let count=0;
// const inc=()=>{
//     ++count;
// }
// [inc(),inc(),inc()]; //output is 3 because count is a global variable and it is being incremented by 1 in each function call and it is being called 3 times so the final value of count is 3

// console.log(count);            // output is 3
// console.log( typeof null)    //object
function foo(x,y,z){
    return x+y+z;
}
const bar=foo.bind(null,1); 
console.log(bar(2,3))



// function hoisting is the default behaviour of moving all the decleraitions at the top of the scope before code execution.
