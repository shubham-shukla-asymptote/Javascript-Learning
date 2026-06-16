class user{
    constructor(username,email,password){
        this.username=username;
        this.email=email;
        this.password=password
    }

}
let chai=new user("chai","chai@.com",123)
console.log(chai)
user.prototype.changeName=function(){
    return `${this.username.toUpperCase()}`
}
user.prototype.printPassword=function(){
    return `${this.password}abc`
}
console.log(chai.changeName())
console.log(chai.printPassword())