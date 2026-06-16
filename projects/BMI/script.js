let form=document.querySelector('form')
form.addEventListener('submit',(e)=>{
    e.preventDefault();
   let height=parseInt(document.querySelector('#height').value)
   let weight=parseInt(document.querySelector('#weight').value)
   let result=document.querySelector('#results')
   let des=document.querySelector('#description')
   if ((isNaN(height) || height <= 0) &&
      (isNaN(weight) || weight <= 0)) {
  
      result.innerHTML = "Please enter valid height and weight";
  }
 else if(height<0|| isNaN(height)){

   result.innerHTML=`enter a valid height`;
 }
 else if(weight<0|| isNaN(weight)){

   result.innerHTML=`enter a valid weight`;
 }
 else{
    let bmi=(weight/((height*height)/10000)).toFixed(2)
    result.innerHTML=`Your BMI is: ${bmi}`
    if(bmi<18.6){
        des.innerHTML=` you are under weight`
    }
   else if(bmi>24.6){
    des.innerHTML=` you are over weight`

    }
    else{
        des.innerHTML=` and you are fit`
    }
 }
 form.reset();
 
   
 
 })