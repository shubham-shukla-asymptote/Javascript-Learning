const batsman=["rohit","Virat","Yuvraj","suresh"];
const bowler=["Bumrah","shami","kuldeep","varun"];
// batsman.push(bowler);// same array modified 
// bowler.push(...batsman);
// console.log(batsman);
// console.log(bowler);
const player=bowler.concat(batsman);//return a new array with all the elements in both the particular array batsman and bowler
const player2=[...batsman,...bowler]; // return a new array with all the elements int both the particular array batsman and bowler 
// console.log(player2);

const number=[1,2,3,[4,5,6],[7,[8,9]]];
const All_number=number.flat(2);//Returns a new array with all sub-array elements concatenated into it recursively up to the specified depth.
// console.log(All_number);
// console.log(Array.isArray(["shubham"]));// return a boolean value 
// console.log(Array.isArray("shubham"))
// console.log(Array.from("shubham"))// creates an array from an array-like object.  [
  's', 'h', 'u',
  'b', 'h', 'a',
  'm'
//]
// return array



//+++++++++++++++++++an  interesting case+++++++++++++++++
console.log(Array.from({name:"shubham"})); /// it return an empty arr because it can not understand that either key or value should be convert to Array
console.log(Array.from({name:"shubham"}))
 // if we want to convert multiple vaiable into array 
 //Array.of(variable1,variable2,variable3); //Returns a new array from a set of elements.