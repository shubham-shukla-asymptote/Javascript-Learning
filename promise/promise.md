### definition:
- promise objects represent the eventual complition or failure
- there are three state of every promise
  - pending: initial state
  - fullfilled: comletetion of operation
  - rejected : reject

- jab  promise fullfilled ho jata hai tab .then(function(){}) run hota 
- pr uske liye resolve ko call karna pdta hai tabhi toh pta chalega ki promise fullfill hua hai 
- Agar na resolve() call karo aur na reject(), to Promise hamesha pending state mein rahega. 

## Example
```javascript
// simple stucture of promise how work
let promiseOne = new Promise(function (resolve, reject) {
    //do an async task 
    // DB calls cryptography,network
    setTimeout(function () {
        console.log('promise one run')
        resolve()
    }, 1000)
})
promiseOne.then(function () {
    console.log('promise consumed!')
})


// some property take from resolve 
let promisetwo = new Promise(function (resolve, reject) {

    setTimeout(function () {
        console.log('promise one run')
        resolve({ "username": "shubham ", "Email": "chai@example.com" })
    }, 1000)
})
promisetwo.then(function (user) {
    console.log(user)
})
 /// then and catch together
 let promiseThree = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = true;
        if (!error) {
            resolve({ "username": "shubham ", "Email": "chai@example.com" })
        }
        else {
            reject('Error! Detected')
        }
    }, 1000)

})
promiseThree.then((user) => {
    console.log(user)
}).catch((error) => {
    console.log(error)
})

```


### chaining

```javascript
let promiseFour= new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = true;
        if (!error) {
            resolve({ "username": "shubham ", "Email": "chai@example.com" })
        }
        else {
            reject('Error! Detected')
        }
    }, 1000)

})
promiseFour.then((user) => {
   return user.username;
}).then((username)=>{
    console.log(username)
}).catch((error) => {
    console.log(error)
}).finally(function(){
    console.log('either Resolved or rejected')
})

```

- A fetch() promise only rejects when the request fails, for example, because of a badly-formed request URL or a network error. A fetch() promise does not reject if the server responds with HTTP status codes that indicate errors (404, 504, etc.). Instead, a then() handler must check the Response.ok and/or Response.status properties.


### async and await
- async aur await JavaScript me asynchronous code ko simple aur readable banane ke liye use hote hain






### fetch
- when fetch write there is two part of it thread keh saakte ho 
- - data


    -  onFullfilled[]----->array containing callback function   and these array are immutable means private hote hai 
    - onRejectect[]------>array containing callback function
- - web Browser/node.js API request handle karta hai
  - from here a newtwork request send with the help of web or node
      - accept ---->goes to onfullfilled array
      - reject ----> goes to rejected array 
- now data have responsibility to send the rrsponse to the global variable in the memory 
this is the overview of whole working of fetch
