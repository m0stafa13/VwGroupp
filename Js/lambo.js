var current = 4;
var end = 11;

function nextImage() {
    current++;

    if (current > end) {
        current = 4;
    }

    document.getElementById("sliderImg").src ="../image/lambo/" + current + ".jpg";
}

function prevImage() {
    current--;

    if (current < 4) {
        current = end;
    }

    document.getElementById("sliderImg").src ="../image/lambo/" + current + ".jpg";
}







 
        function openMenu(){
    document.getElementById("sideMenu").style.left = "0";
}

function closeMenu(){
    document.getElementById("sideMenu").style.left = "-300px";
}
 