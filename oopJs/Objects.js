// function add(a,b){
//     return a+b;
// }
// console.log(add)
// add.name="shubham"
// console.log(add.name) // shubham working like an Object
// console.log(add.prototype)//{}

function createUser(username,value){
    this.username=username
    this.value=value
    // return this // if you not return this then you must apply new for print the calue of chai or tea but if you retur  the it work although overwite problem are there
}
//canwe inject new method or function in prototype??
createUser.prototype.increment=function(){
    return this.value++; // internally value become 251 postIncrement
}
createUser.prototype.printValue=function(){console.log(this.value)}
let tea= new createUser("tea",250)// object 
let chai=  new createUser("chai",25)// object
console.log(typeof(tea)) //object 
console.log(chai)
console.log(createUser.prototype)
tea.printValue()


console.log(tea.increment()) // this gives undefined





/*Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.*/
