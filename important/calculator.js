// function calculator(a,b){
//    return {
//     sum(){
//         return a+b;

//     },
//     mul(){
//         returna*b;
//     },
//     div(){
//         return a/b;
//     }
//    }
// }
// let calci=new calculator(4,5);
// console.log(calci);
function calculator(a,b){
    this.a=a,
    this.b=b,
this.sum=function(a,b){
return this.a+this.b;
},
this.mul=function(a,b){
return this.a*this.b;
},
this.div=function(a,b){
return this.a/this.b;
}
}
let Calculator=new calculator(4,6);
console.log(Calculator.mul());