// let str=new String('shubham');
// console.log(str.charAt(2));
// console.log(str.length);//str is object but we can fnd the length by str.length
// console.log(typeof str);
// let string="shubham";
// console.log(typeof string);
// console.table([string,str]);



// const s1 = "2 + 2"; // creates a string primitive
// const s2 = new String("2 + 2"); // creates a String object
// console.log(eval(s1)); // returns the number 4
// console.log(eval(s2)); // returns the string "2 + 2"

//The eval() function evaluates JavaScript code represented as a string and returns its completion value. The source is parsed as a script.


//************************************************************************ */
//SOME METHODS OF STRING IN BROWSER CONSOLE




// let newStr=str.substring(0,4);// negative index are not allowed
// let newString=str.slice(0,4);//newgative index allowed 
// console.table([newStr,newString]);




// let name="     shubham     ";
// console.table([name,name.trimStart()]);
// console.table([name,name.trimEnd()]);
    

// let name="shukla";
// console.log(name.replace("shukla","shubham"));



//split method
//The split() method of String values takes a pattern and divides this string into an ordered list of substrings by searching for the pattern, puts these substrings into an array, and returns the array.  str.split(intput on the basis you want to split out );


//repeat method

// let m="sorry! "
// console.log(`yarr bahut galt kiya .main kuch kehna chahta hun ${m.repeat(3)}`);


// anchor() method
//The anchor() method of String values creates a string that embeds this string in an <a> element with a name (<a name="...">str</a>).
// const contentString = "Hello, world";

// document.body.innerHTML = contentString.anchor("hello");
// <a name="hello">Hello, world</a> /// expected output



//const contentString = "Hello, world";

// document.body.innerHTML = contentString.bold();


//includes The includes() method of String values performs a case-sensitive search to determine whether a given string may be found within this string, returning true or false as appropriate.