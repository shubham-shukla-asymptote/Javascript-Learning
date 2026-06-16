// falsy values: false, 0, '', null, undefined, NaN BigInt(0n) -0
// truthy values: all values that are not falsy


// nullish coalescing operator (??) - returns the right-hand side operand when the left-hand side operand is null or undefined, otherwise returns the left-hand side operand
let a = null;
let b = a ?? 'default value';
console.log(b); // Output: 'default value'