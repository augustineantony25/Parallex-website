let text = document.getElementById('text');
let leaf = document.getElementById('leaf');
let hill1 = document.getElementById('hill1');
let hill4 = document.getElementById('hill4');
let hill5 = document.getElementById('hill5');
let cloudy = document.getElementById('cloudy');
let skylinelogo = document.getElementById('tree');
let scrollSound = document.getElementById('scrollSound');

let soundPlayed = false; 


window.addEventListener('scroll',()=>{
    let value = window.scrollY;
    skylinelogo.style.top = value * -1.5 +'px';
    cloudy.style.top = value * -1.5 +'px';
    text.style.marginTop = value * 2.5 +'px';
    leaf.style.top = value * -1.5 +'px';
    leaf.style.left = value * 1.5 +'px';
    hill5.style.left = value * 1.5 +'px';
    hill4.style.left = value * -1.5 +'px';
    hill4.style.left = value * -1.5 +'px';
    hill1.style.top = value * 1.5 + 'px';



    if (value > 100 && !soundPlayed) {
        scrollSound.currentTime = 0; // restart from beginning
        scrollSound.play();
        soundPlayed = true;
    }

    // Reset trigger if scrolled back up
    if (value < 50) {
        soundPlayed = false;
    }
    
})
