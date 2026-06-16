// first we have to get random color
let randomColor = function () {

    let hex = '0123456789ABCDEF'
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)]
    }
    return color;
}
let varColor;
let start = document.querySelector('#start')
let stop = document.querySelector('#stop')
let changeColor = function () { document.body.style.backgroundColor = randomColor(); }
start.addEventListener('click', (e) => {
    if (!varColor) {
        varColor = setInterval(changeColor, 1000);
    }
})
stop.addEventListener('click', (e) => {
    clearInterval(varColor)
    varColor = null; // Interval stop karne ke baad reference ko null kar dete hain.
    // Isse hume pata chalta hai ki currently koi interval run nahi ho raha.
    // Start button par `if (!varColor)` check karke multiple intervals
    // create hone se bach sakte hain.un
})