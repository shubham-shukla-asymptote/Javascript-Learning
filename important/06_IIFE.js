//immediately Invoked function Expresion
// it is the function which doesn'nt need the calling for execution 
//syntax
//it is written in parenthesis ({
(function () {
    let username = "shubham"
    // Code inside here runs immediately
    console.log("IIFE executed!");
})();         // semicolon is neccessary otherwise it cann't find it ending line 
//                            })
let username = "shubham shukla";    // doesn't affect reinitialization of username give no error because Variables inside an IIFE are private and don’t pollute the global scope.
console.log(username);
//Variables inside an IIFE are private and don’t pollute the global scope.

((name) => {
    console.log(`Welcome ! ${name} in the era of devil`);

}

)("shubham");










//++++++++++++++++++++++++++++++++++++++++Global Execution context++++++++++++++++++++++++++++++++++++++




// The Execution Context in JavaScript is a conceptual environment where code is parsed and executed. It contains all the information necessary for the JavaScript engine to execute the code, including variables, functions, and the value of this. It is fundamental to understanding how JavaScript operates behind the scenes.

// Types of Execution Contexts

// There are two primary types of Execution Contexts:

// 1.Global Execution Context (GEC): This is the default context created when a script is loaded. It handles all code not inside a function and creates the global object (e.g., window in browsers) and the this keyword pointing to it. Only one GEC exists per script.

// 2.Function Execution Context (FEC): Created whenever a function is invoked. Each function call generates its own FEC, which includes its own variables, arguments, and this value. Multiple FECs can exist during runtime.

// Phases of Execution Context Creation

// The creation of an Execution Context occurs in two phases:

// 1.Creation Phase: Memory Allocation: Variables declared with var are initialized to undefined, while function declarations are stored in memory. This process is known as hoisting. Scope Chain Creation: Determines the accessibility of variables and functions based on their lexical environment. Setting this: The value of this is determined based on the context (global, function, or object).

// 2.Execution Phase: The JavaScript engine executes the code line by line, updating variable values and executing functions.







// JavaScript is a single-threaded language — meaning it executes code one statement at a time on a single main thread.