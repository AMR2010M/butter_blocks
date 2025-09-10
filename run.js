var xd = true;
var x = document.getElementById('x');
var y = document.getElementById('y');

window.onscroll = function() {
    if (xd) {
        xd = false; // Prevent further execution
        incrementNumbers(x, 250);
        incrementNumbers(y, 100);
    }
};

function incrementNumbers(element, max) {
    let i = 0;
    const interval = setInterval(function() {
        element.innerText = i;
        if (i >= max) {
            clearInterval(interval);
        }
        i++;
    }, 1);
}
