// let prop=Object.getOwnPropertyDescriptor(Math,"PI")// object
// /*{
//   value: 3.141592653589793,
//   writable: false,
//   enumerable: false,
//   configurable: false
// }*/

// prop.writable=true;
// prop.value=5
// console.log(prop) //{ value: 5, writable: true, enumerable: false, configurable: false }

// // let myPi=Object.create(null) // it works 
let math={
    PI:3.4556786548,
    floor:function(num){
        return parseInt(num)
    }
}


let PI=Object.getOwnPropertyDescriptor(math,"PI")
// console.log(obj)//{ value: 4, writable: true, enumerable: true, configurable: true }
/* console.log(PI){
  value: 3.4556786548,
  writable: true,
  enumerable: true,
  configurable: true
}*/

// we can also modified the property like writable enumerable
Object.defineProperty(math,'PI',{
    writable:false,
    enumerable:false
})
// console.log(Object.getOwnPropertyDescriptor(math,"PI"))
/*{
  value: 3.4556786548,
  writable: false,
  enumerable: false,
  configurable: true
}*/


for(let [key,value] of Object.entries(math)){
console.log(`${key}:${value}`)
}
//floor:function(num){
        // return parseInt(num)
   // }
   // here the value of Pi not print because its enumerable properties is false so it cann't print by iteration