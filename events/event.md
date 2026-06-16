# some basic and important concept
- you should not directly inject event in you html tag it is not feasible when you scale up you project so avoid it 
- better way
```javascript
 document.getElementById('owl').onclick = function(){
     alert("owl clicked")
    }

```
- best way
- But above code are also no recommendable beacuse of its less functionality and method so we use event listener instead  of this 
```javascript
document.getElementById('owl').addEventListener('click',(e)=>{
    alert('owl clicked');
})
```
## what we have to study about event
- type
- timestamp
- preventDefault
- target 
- toElement
- srcElement
- currentTarget
- clientX
- CLientY
- offSet
- screenX
- screenY
- altKey,ctrlKey
- keyCode
- Event propogation have  two thing one is Event bubbling(value false) (bottom to top events applies) 2nd event capturing mode(value true )(top to bottom)
### event Bubbling
```javascript
document.querySelector('#images').addEventListener('click',(e)=>{
    console.log('images inside ul clicked')
},false)
document.querySelector('#owl').addEventListener('click',(e)=>{
    console.log('owl clicked')
},false) // default value is false
```
- if we click on the other images except owl then we got ## images inside ul clicked ##
- but if we click on owl then first 'owl clicked' then 'images inside ul clicked'
- bottom to top knows as event bubbling

### Capaturing 
- ismain ulta hota hai
```javascript
document.querySelector('#images').addEventListener('click',(e)=>{
    console.log('images inside ul clicked')
},true) 
document.querySelector('#owl').addEventListener('click',(e)=>{
    console.log('owl clicked')
},true)

```
- when owl clicked first we got 'images inside ul clicked' and then 'owl clicked' 
- Top to bottom
### prevention from event propogation
- we have a method
``` javascript
document.querySelector('#owl').addEventListener('click',(e)=>{
    console.log('owl clicked')
   e.stopPropogation()
},true)
```
### defaultPrevent
``` javascript
document.getElementById('google').addEventListener('click',function(e){
       e.preventDefault();
    //     e.stopPropagation()
    //     console.log("google clicked");
     }, false)
```
- it stop to open the google website when u click on the event google

### removing tag
```javascript
document.querySelector('#images').addEventListener('click', function(e){
        console.log(e.target.parentNode);
        // let removeIt=e.target.parentNode;
        // removeIt.remove();  // this is not a better way firstly you have to check that e.target.tagName must be an img
        if (e.target.tagName === 'IMG') {
            console.log(e.target.id);
            let removeIt = e.target.parentNode
            removeIt.remove()
        }
    
        
    })
```