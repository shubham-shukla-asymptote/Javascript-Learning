class user{
    constructor(username){
        this.username=username
    }
}
class teacher extends user{
     constructor(username,email,password){
       super(username)
        this.email=email;
        this.password=password
    }

}
let teacher1=new teacher("chai","chai@.com",1234)
console.log(teacher1)
// the problem of call and passing parameter this is solve when we call a function in another function which use the parameter pf 2nd func parameter




// static keyword use to restrict the access of any method to any of its instances
