# Javascript And Classes
- is there classes in javaScript
  - JavaScript is a prototype-based language because objects inherit properties and methods through the prototype chain. The class keyword is only syntactic sugar built on top of this prototype system.


# oop
## object
- collection of properties and methods
 ## why we use oop
 - OOP in JavaScript is used to organize code by grouping related data and functions into objects.It makes code reusable, easier to maintain, and scalable for large applications.
## part of oop
- constructor functions
- instances(new,this)
- prototypes
- classes

## 4 pillers
- abstraction
- polymorphism
- encapsulation 
- inheritance

### constuctor function
### need 
```javascript
let obj=function(username,loginCount,isLoggedIn){
    this.username=username
    this.loginCount=loginCount
    this.isLoggedIn=isLoggedIn

return this;
}
let user=obj("shubham",6,true)
// console.log(user)
//  username: 'shubham',
  //loginCount: 6,
 // isLoggedIn: true and other some extra details
 // but if we declare an other user
 let usertwo=obj("chai",5,false) // this will overwrite the priviouse user value and if we print user
 console.log(user)
 //username: 'chai',
  //loginCount: 5,
  //isLoggedIn: false
  // although we give this parameter to usertwo
  // because there are same memory reference 
    
```
- the above problem solved by constructor function which create a seperate instances in memory 
### keyword : new 
- when you write new keyword 
 - first create an empty object
 - them constructor function called 
``` javascript
let user=new obj("chaiAurCode",6,true)
let userTwo=new obj("chai",4,false)
// both got differnt output and no overwrite here and also exta material gone
```

### constuctor
```javascript
console.log(user.constructor)//obj
console.log(user instanceof obj)// true
console.log(user instanceof Object)// true
```




### every thing in javascript is object and object has no parent elementz