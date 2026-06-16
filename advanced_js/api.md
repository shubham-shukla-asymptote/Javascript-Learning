## basic 
- how to get the public api 
- how to read an api 

### source 
- example [randomUser]( 'https://api.github.com/users/hiteshchoudhary')
- in this form api reading is so difficult
-  there is site named [formatApi](https://jsonformatter.org/)
- now you can read api in any format like tree text code etc.
 ## XMLhttpRequest
 - EventTarget<---
XMLHttpRequestEventTarget<---
XMLHttpRequest

- XMLHttpRequest.state= 
 there are five state as output you see below
 
| Value | State            | Description                                                   |
| ----- | ---------------- | ------------------------------------------------------------- |
| 0     | UNSENT           | Client has been created. open() not called yet.               |
| 1     | OPENED           | open() has been called.                                       |
| 2     | HEADERS_RECEIVED | send() has been called, and headers and status are available. |
| 3     | LOADING          | Downloading; responseText holds partial data.                 |
| 4     | DONE             | The operation is complete.                                    |
- this is the old technique how we call an api

### procedure
- first you have to create an object
- then open() it 
- obj.open() have two parameter
onle is request type and 2nd is url string of api
- code
``` javascript
const requestUrl= 'https://api.github.com/users/hiteshchoudhary'
    let xhr=new XMLHttpRequest()
    xhr.open('GET',requestUrl) // we can print its state
   console.log( xhr.readyState) // this give the state only at that particular moment
   xhr.onreadystatechange=function(){
       console.log( xhr.readyState)
   if(xhr.readyState===4){
    let reponse=JSON.parse(this.responseText) //  now it accessible
    console.log(this.reponseText) 
    // console.log(typeof(this.responseText))// string 
   } // now we have got the reponse

   } // it give all the value of state further

    xhr.send()
```
- we got String reponse if we want to access information we have to convert it into json by JSON.parse(string)
 ### assignment
 -  - find photo
     - followers 
     - and make a card
     - ceate a button when user click it could see the card

### console.log
- Dhyan rahe, console.log() ECMAScript language ka core feature nahi hai; ye browser aur environments jaise Node.js dwara provide kiya gaya standard console API hai. Lekin practical JavaScript programming me ise JavaScript ka hi hissa mana jata hai.
- browser main ye DevTools ka  debugging tool hai

- node.js V8 engine pr kam karta hai 
- uska saara code cpp main likha hai 