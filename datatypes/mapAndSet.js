// let map=new Map();
// map.set(1,"58");
// map.set("name",'shubham');
// map.set('Loves','football')
// // console.log(map.size)
// // console.log(map.get('Loves'));
// // console.log(typeof map)
// // for(let key of map.entries() ){
// //     console.log(key)                   //mao.enteries
// // // }
// // for(let key of map.keys() ){
// //     console.log(key)
// // } 
// // for(let key of map.values() ){
// //     console.log(key)
// // }
// for(const [key,value] of map){console.log(`${key}->${value}`)}
// console.log(`type of map is ${typeof map}`)
  // map is an iterable object that allows you to store key-value pairs and maintain the order of insertion. It provides methods for adding, retrieving, and deleting key-value pairs, as well as iterating over the entries in the map.

  // some methods are set(), get(), has(), delete(), clear(), size, keys(), values(), entries() etc.

  // object is a collection of key-value pairs where the keys are strings (or symbols) and the values can be of any type. It does not maintain the order of insertion and does not have built-in methods for iterating over its entries.

  // some methods are Object.keys(), Object.values(), Object.entries(), hasOwnProperty() etc.

  let obj={
    "name":"shubham",
    "age":23,
    "hobbies":["football","coding"],
  }
// for(let key in obj){}
// for(let key,value in obj){}


  for(let [key,value] of Object.entries(obj)){
    console.log(`${key}->${value}`)
  }