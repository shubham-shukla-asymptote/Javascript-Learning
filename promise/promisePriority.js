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


// we can write  without holding into varible

// when we have to recieve data from network 
let promisetwo = new Promise(function (resolve, reject) {

    setTimeout(function () {
        console.log('promise one run')
        resolve({ "username": "shubham ", "Email": "chai@example.com" })
    }, 1000)
})
promisetwo.then(function (user) {
    console.log(user)
})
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


fetch('https://api.github.com/users/hiteshchoudhary').then((response)=>{
    return response.json()
}).then((data)=>{
    console.log(data)
}).catch((error)=> console.log(error)).finally(()=>{
    console.log('operation response obtained!')
})



// output is 
// //{
//   login: 'hiteshchoudhary',
//   id: 11613311,
//   node_id: 'MDQ6VXNlcjExNjEzMzEx',
//   avatar_url: 'https://avatars.githubusercontent.com/u/11613311?v=4',
//   gravatar_id: '',
//   url: 'https://api.github.com/users/hiteshchoudhary',
//   html_url: 'https://github.com/hiteshchoudhary',
//   followers_url: 'https://api.github.com/users/hiteshchoudhary/followers',
//   following_url: 'https://api.github.com/users/hiteshchoudhary/following{/other_user}',
//   gists_url: 'https://api.github.com/users/hiteshchoudhary/gists{/gist_id}',
//   starred_url: 'https://api.github.com/users/hiteshchoudhary/starred{/owner}{/repo}',
//   subscriptions_url: 'https://api.github.com/users/hiteshchoudhary/subscriptions',
//   organizations_url: 'https://api.github.com/users/hiteshchoudhary/orgs',
//   repos_url: 'https://api.github.com/users/hiteshchoudhary/repos',
//   events_url: 'https://api.github.com/users/hiteshchoudhary/events{/privacy}',
//   received_events_url: 'https://api.github.com/users/hiteshchoudhary/received_events',
//   type: 'User',
//   user_view_type: 'public',
//   site_admin: false,
//   name: 'Hitesh Choudhary',
//   company: null,
//   blog: 'https://hitesh.ai',
//   location: 'India',
//   email: null,
//   hireable: null,
//   bio: 'I make coding videos on youtube and for courses. My youtube channel explains my work more. Check t
// hat out',
//   twitter_username: 'hiteshdotcom',
//   public_repos: 123,
//   public_gists: 6,
//   followers: 57863,
//   following: 0,
//   created_at: '2015-03-23T13:03:25Z',
//   updated_at: '2026-06-04T14:16:27Z'
// }
// operation response obtained!
// promise one run
// promise consumed!
// promise one run
// { username: 'shubham ', Email: 'chai@example.com' }
// Error! Detected
// Error! Detected
// either Resolved or rejected



// see here that the promise code first run from fetch and settimeout run after that beacuse of that the fetch queue have higher priority than callbackFunction queue
