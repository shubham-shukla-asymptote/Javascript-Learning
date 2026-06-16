## Some Basic Commands 
- Windows Give you the method used in the development
- document-> gives you the content of your html doument 
- doument.getElementById('id')-> gives you the content of that attribute tag
- document.getElementById('id').id-> it gives you the ID name
- document.getElementById('id').className-> it tells the class of the tag that id belongs to that tag
- doument.innerHTML-> you can change the content of the page in temporary basis
- this-> it gives the windows in browser
- document->tag->getAttribute('class or id')-> you can find attribute of ant tag
- setAttribute('class','name')-> it will set the call in any tag in which you wanted to add a new attribute it always override 
- let title=dcument.GetElementById('title')->it is a object and every method can be accessed and added by using . operator 
- title.innerText or .innerHTML or .textContent-> output your content 

# Difference between textContent and innerText 
- innerText->  it gives only the content which display is not none
- textContent-> it gives the content also which display is none 
- innerHTML-> it also give the tag inside that tag exactly it give all the thing which is in the that tag 


# querySelector
 -> document.querySelector('h1 or '#id' or '.class' ')-> it gives the first tag that belong to the above condition
- you can also get any input[type="password"] then you got that 

## Accessing List
- ul have three li child
- we want acces to first li 
- let MyUl=document.querySelector('ul') then MyUl.querySelector('li')
- if you select all using querySelectorAll('li')
- it give a nodeList not an array it a general mistake during programming everyone understand a that this is an array 
- myLiList[index] for accesing in nodeList its prototype have not map 
- we can apply methods like forEach
 ```javascript
myLiList.forEach(function (l)=>{
    l.style.background.color="green"
})
```


- if we acces this unorderedlist by getElementbyclassName('item-list') it gives a HTMLCollection which is different from nodeList



- we have to convert that htmlCollection into Array for  apply a array method


# Task
- do manipulations on any web page 

# parent and child
- let parent=document.querySelector('.parent')
- we can find all the children of this 
- parent.children this is to find all child as HTMLCollection[length]
- for applying forEach we have to convert first into array then use forEach
- we have an other method firstElementChlid  and lastElementChild get first element
- if you have any child you can find the parent by using child.parentElement

# create element
- createElement('element')
- setAttribute('attribute','content')
- createTextNode('text')
- appendChild('child')

# edit element 
- select the element
- we can select a particular li by using this 
- let secondLang=document.querySelector("li:nth-child(2)")
- create new li and add some text and then you can replaceWith(newli)
