class user{
    constructor(email,password){
        this.email=email;        
        this.password=password
    }
    get password(){
 return this._password.toUpperCase() //TypeError: Cannot set property password of #<user> which has only a getter you need to make setter also 
    }
    set password(password){
        this._password=password; //RangeError: Maximum call stack size exceeded you have to change the varible name while get and set of password
    }
}
let hitesh=new user("hitesh@gmail.com",'acb@123')
console.log(hitesh.password)


// now it works well