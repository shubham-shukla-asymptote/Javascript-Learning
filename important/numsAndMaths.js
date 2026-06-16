const score=400; // primitive numnber
console.log(typeof(score));
 const balance=new Number(100);
// console.log((balance)&(1<< balance.toString().length)); //it tells us about the kth bit in binary representation of balance 
  console.log(balance.toFixed(3));
  // x.toFixed() only works when we store the number  in a number object  format 



//The Math namespace object contains static properties and methods for mathematical constants and functions.


const n=10000000;
console.log(n.toLocaleString()); // change this number into  international number system
console.log(n.toLocaleString('en-IN')); // change into indian number system 
            



//++++++++++++++++++++++++++++++++++Math++++++++++++++++++++++++++++
const num=3.14159;
console.log(Math.round(num));
console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(Math.random());
// /*The Math.random() static method returns a floating-point, pseudo-random number that's greater than or equal to 0 and less than 1
function getRandomInt( max,min){
    return Math.floor((Math.random())*(max-min+1) +min);
}
console.log(getRandomInt(20,10));
// it give us any number greater than or equal to  min value and less than max value 












// //    /**
//      * Returns the natural logarithm of 1 + x.
//      * @param x A numeric expression.
//      */
//     log1p(x: number): number;

//     /**
//      * Returns the result of (e^x - 1), which is an implementation-dependent approximation to
//      * subtracting 1 from the exponential function of x (e raised to the power of x, where e
//      * is the base of the natural logarithms).
//      * @param x A numeric expression.
//      */
//     expm1(x: number): number;

//     /**
//      * Returns the hyperbolic cosine of a number.
//      * @param x A numeric expression that contains an angle measured in radians.
//      */
//     cosh(x: number): number;

//     /**
//      * Returns the hyperbolic sine of a number.
//      * @param x A numeric expression that contains an angle measured in radians.
//      */
//     sinh(x: number): number;

//     /**
//      * Returns the hyperbolic tangent of a number.
//      * @param x A numeric expression that contains an angle measured in radians.
//      */
//     tanh(x: number): number;

//     /**
//      * Returns the inverse hyperbolic cosine of a number.
//      * @param x A numeric expression that contains an angle measured in radians.
//      */
//     acosh(x: number): number;

//     /**
//      * Returns the inverse hyperbolic sine of a number.
//      * @param x A numeric expression that contains an angle measured in radians.
//      */
//     asinh(x: number): number;

//     /**
//      * Returns the inverse hyperbolic tangent of a number.
//      * @param x A numeric expression that contains an angle measured in radians.
//      */
//     atanh(x: number): number;

//     /**
//      * Returns the square root of the sum of squares of its arguments.
//      * @param values Values to compute the square root for.
//      *     If no arguments are passed, the result is +0.
//      *     If there is only one argument, the result is the absolute value.
//      *     If any argument is +Infinity or -Infinity, the result is +Infinity.
//      *     If any argument is NaN, the result is NaN.
//      *     If all arguments are either +0 or −0, the result is +0.
//      */
//     hypot(...values: number[]): number;

//     /**
//      * Returns the integral part of the a numeric expression, x, removing any fractional digits.
//      * If x is already an integer, the result is x.
//      * @param x A numeric expression.
//      */
//     trunc(x: number): number;

//     /**
//      * Returns the nearest single precision float representation of a number.
//      * @param x A numeric expression.
//      */
//     fround(x: number): number;

//     /**
//      * Returns an implementation-dependent approximation to the cube root of number.
//      * @param x A numeric expression.
//      */
//     cbrt(x: number): number;
// }
