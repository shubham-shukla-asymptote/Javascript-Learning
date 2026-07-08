let response
let requestUrl='https://api.github.com/users/hiteshchoudhary'
let xhr=new XMLHttpRequest()
xhr.open('GET',requestUrl);
const onreadystatechange=function(){
    console.log(xhr.readyState);
}
