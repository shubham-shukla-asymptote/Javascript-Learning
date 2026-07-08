## closure
- A closure in JavaScript is created when a function remembers and accesses variables from its outer scope, even after that outer function has finished executing.

- Closures are a core concept in JavaScript because functions are first-class citizens and have lexical scope.
### how it works
- When a function is defined inside another function, it has access to:
  - Its own local variables.
  - Variables of its outer function(s).
  - Global variables.
- Even if the outer function has returned, the inner function still retains access to those variables — this is the closure.
## lexical Scope
[Mozilla](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) 

 ```javascript
function init() {
            let name = "Mozilla"; // name is a local variable created by init
            function displayName() {
                // displayName() is the inner function, that forms a closure
                console.log(name); // use variable declared in the parent function
            }
            displayName();
        }
        init();
```


### closure
```javascript
function makeFunc() {
  const name = "Mozilla";
  function displayName() {
    console.log(name);
  }
  return displayName;
}

const myFunc = makeFunc();
myFunc();
```
- At first glance, it might seem unintuitive that this code still works. In some programming languages, the local variables within a function exist for just the duration of that function's execution. Once makeFunc() finishes executing, you might expect that the name variable would no longer be accessible. However, because the code still works, this is obviously not the case in JavaScript.
- The instance of displayName maintains a reference to its lexical environment, within which the variable name exists.
- The reason is that functions in JavaScript form closures 