let data={
    "username":"chaiAurCode",
    "loginCount":6,
    "isLoggedIn":true,
     printName:function(){
        console.log("username:",this.username)


        console.log(this)  // this object as output
    }
}
console.log(data.printName())
// console.log(this) /// {}

// constuctor Function new 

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
 // isLoggedIn: true
 // but if we declare an other user
 let usertwo=obj("chai",5,false) // this will overwrite the priviouse user value and if we print user
 console.log(user)
 //username: 'chai',
  //loginCount: 5,
  //isLoggedIn: false
  // although we give this parameter to usertwo
  // because there are same memory reference 
    