## Scope 
- The scope is the current context of execution in which values and expressions are "visible" or can be referenced.
### current context of execution
- the current context of execution (also called the execution context) in JavaScript is the environment in which the currently running code is evaluated and executed.
- ` JavaScript has the following kinds of scopes:

   - Global scope: The default scope for all code running in script mode.
   - Module scope: The scope for code running in module mode.
   - Function scope: The scope created with a function.`
   - block scope: The scope created with a pair of curly braces 
- **Blocks only scope let and const declarations, but not var declarations.**

## Hoisting
1. **Hoisting in JavaScript is the behavior where variable, function, and class declarations are moved to the top of their scope during the compilation phase, before the code is executed.**
2. **Function declarations are fully hoisted — you can call them before they are defined.**
3. only the declarations are hoisted, not the initializations.in case of variable and classes
4.  **function expressions follow variable hoisting rules.**


### global execution context this in browser is window object

# Execution context
- **three types of execution context**
1. Global execution context
2. function execution context
3. eval execution context
 ## How javascript code run behind the seen
 1. memory creation phase:
 2. execution phase

```javascript
var a=5;
let b=6;
function addNum(num1,num2){
    let total=num1+num2;
    return total;
}
let result1=addNum(a,b)
let result2=addNum(10,4)
```
## steps
1. **global exection**--->**this**
2. **memory phase**:all varibles are collected together and stored above example both varible a,b store and initialized with undefined.and function store with their definition
3. **execution phase**:
(i): value initialized
(ii) function create another **exection context** it have **new varible Environment** and **Execution thread** 
  - then again two step is processed
    - memory phase and execution phase for function
  - when funtion return something it goes to global execution context and function execution context delete from the memory


