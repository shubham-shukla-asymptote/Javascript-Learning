let sum=(a,b)=>{   /////1
    return a+b;
}
let sum1=(a,b)=> a+b;// implicit return funtion function understand return if this is a single statement 
// both sum and sum1 function are same 
 let returnObject=()=>({username:"shubham shukla"})                        // if you want to return Object then hou have to write just above function in parenthesis


console.log(this);                       /// an empty object 
function chai(){
    let username="shubham shukla"       // we cann't access the username with this.username beacause it works only in object  it gives undefined 
    console.log(this);
    return "shubham shukla";
}
chai();
let ch=()=>{
    console.log(this);

}
ch();                                   // it gives also an empty object