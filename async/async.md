## Some Imoportant word
- javascript is a synchronus language 
- it is also a single threaded language
### synchronous
- code run line by line 
- every line waits the excution of the above line of it 
- execution context create in memory and call stack also generated

## Blocking Code and Non Blocking code
### Blocking Code
- Block the flow of program
- read file sync
### Non Blocking Code
- doesn't block the flow of code 
- read async file

## methods
 ### setTimeOut
 ```javascript
 let printMe=function(){
    console.log('shubham shukla')
 }
 setTimeOut(function(){
    console.log('shubham shukla')
 },1000)

 // we can also pass the function reference in the place of callback function
  let changeMe=setTimeOut(printMe,1000) // this will do same work 
 ```

 ### clearTimeOut
 - it needs the reference of the setTimeOut function as a parameter
 ```javascript
 let printMe=function(){
    console.log('shubham shukla')
 }
 setTimeOut(function(){
    console.log('shubham shukla')
 },1000)
   const changeMe=setTimeOut(printMe,1000)
   clearTimeOut(changeMe) 
       
 ```
 - this is not good because what it means that you want to add setImeout and write clearTimeOut .
 - it nullify the effect so we have to apply clear time out when we want means you should wrap up this line in any event 
  - THE BEST WAY IS 
  ``` javascript
  document.querySelector('#stop').addEventListener('click',(e)=>{
   clearTimeOut(changeMe) 
   console.log('stopped');
  })
  ```