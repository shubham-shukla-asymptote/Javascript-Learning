
function User(email,password){
        this._email=email,
        this._password=password
        Object.defineProperty(this,'email',{
           get:function(){
            return this._email.toUpperCase()
           },
           set:function(value){
            this._email=value
           } 
        })
        Object.defineProperty(this,'password',{
           get:function(){
            return this._password.toUpperCase()
           },
           set:function(value){
            this._password=value
           } 
        })
        
}
// let chai= new User("chai@gmail.com","abcyari@58")
// console.log(`${chai.email}:${chai.password}`)



/// object
// _get_set.js // least use of this method
let user={
    _email:"chai@gmail.com",
    _password:"abcyari@58",
    get email(){
        return this._email.toLocaleUpperCase()
    },
    set email(value){
        this._email=value
    }
}
const chai=Object.create(user)
console.log(chai.email)//ye likhte ho, actually getter call hota hai.
user.email="shubh@gmail.com"
console.log(chai.email) //we can change it from outside 
// what is the benefits of get and set here




