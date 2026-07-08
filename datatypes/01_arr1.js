// const myarr=[1,4,5,6,7,2]
 // javascript array are resizable we can add more element after initializing
 //+++++++++++++++++++++++++++++++++++++ Copying array
 //shallow copy     const arr1=myarr    reference is same for both arr in the memory 
 // deep copy  using spread operator (...arr)    arr1=[...myarr];
 // using slice let b=myarr.slice();
// methods


// we can declare  by usng new 
// const myarr2=new Array(1,2,3,4);
const arr=[7,8,9];
const arr1=Object.assign([],arr);
// console.log(arr1); // deep copy but If your array contains objects, those objects are still shared.
// // push method
// arr1.push(5);
console.table([arr1,arr]);

// pop method remove last element
// arr.pop();

// console.table([arr1,arr]); // once you assign then whatever you do in your original arr doesn't affect deep copy



// unshift method  generally not preferable beacause it add element in start and it need reindexing of the remainnig element beacuse we have to shift the each element one step ahead 



 // shift method remove element from start


 // arr.includes()   bool output
 // arr.indexof() int val output
   const newArr=arr1.join(); // it convert the  arr into string 
   console.log(newArr);
   console.log(typeof(newArr))




// const arr=[2,3,4,5,6];
const myArr=arr.slice(1,3);    //he slice() method of Array instances returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. 
// console.log("A",myArr);
const a=arr.splice(1,3);     //The splice() method of Array instances changes the contents of an array by removing or replacing existing elements and/or adding new elements in place 
// console.log(arr);      // here it remove the elment from 1to 3 index from the original array
console.log("B",a);

