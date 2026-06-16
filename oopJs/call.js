 function setUsername(username){
    this.username=username;
    console.log("called")
 }
 let createUser=function(username,email,password){
    // setUsername(username); // confusing but only refernce pass to the createUser object that why username don't set for explicitely call we use call mthod 
    // setUsername.call(username); // ab bhi kaam nhi ho raha hai beacuse when this call the execution context deleted and not any thing accessbile by createuser but if we pass this as first parameter this line code then setUsername get all attribute to the createUser even when it will deleted
setUsername.call(this,username) // this will work
    this.email=email;
    this.password=password
 }
 let user=new createUser("chai","chai@fb.com",123)
 console.log(user) //createUser { email: 'chai@fb.com', password: 123 } no username in output 
 // the problem is