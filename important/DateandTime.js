 const date=new Date(); //2026-03-29T06:30:41.960Z
// console.log(date.toDateString()); //Sun Mar 29 2026
// console.log(date.toLocaleDateString());//29/3/2026
// console.log(date.toLocaleString());//29/3/2026, 12:40:06 pm
//  // if we want to create own date 
//  const date=new Date(2005,2,20);
//  const date1=new Date(2026,1,3,5,3);
//  console.log(date1.toLocaleString());
 
//  const date=new Date("2005-02-20");//   20/2/2005, 5:30:00 am
// //   const date1=new Date("03-02-2005"); //2/3/2005, 12:00:00 am
// //  console.log(date1.toLocaleString());
//  let samay=Date.now();
// let tame=date.getTime();
// console.log(Math.floor(samay/1000));//1774769743
// console.log(Math.floor(tame/1000));
// let date =new Date();
// console.log(date.getTimezoneOffset()); //-330 // give the differnce between IST and GMT in minutes 
 console.log(date.toLocaleString('Default',{ 
   weekday:"short", //Sun
    day:"numeric" //Sun 29

 }));


