const strt_btn = document.getElementById('start-btn');
const strt = document.getElementById('start');
const timer = document.getElementById('timer');
const score=document.getElementById('score');

let time = 10;

strt_btn.onclick = function() {
    let point=0;
    score.innerText=point;
    // Reset the game
    time = 20;
    timer.innerText = time;
    timer.classList.remove('game-over');

    strt.id = 'start-act';

    // Make the mole appear randomly
    let mole = setInterval(function() {

        // Remove previous mole
        document.querySelectorAll('.hole').forEach(function(hole) {
            hole.innerHTML = '';
        });

        // Select a random hole
        let random = Math.floor(Math.random() * 9) + 1;
        let hole = document.getElementById('hole' + random);

        let btn = document.createElement('button');
        btn.classList.add('mole-btn');

        let img = document.createElement('img');
        img.src = 'engineer.png';
        img.classList.add('mole');

        btn.appendChild(img);

        // Make the mole clickable
        btn.onclick = function() {
            point++
            score.innerText=point;
            btn.remove();
        };

        // Add button to selected hole
        hole.appendChild(btn);

    }, 1000);


    // Countdown timer
    let countdown = setInterval(function() {

        time--;
        timer.innerText = time;

        if (time <= 0) {

            clearInterval(countdown);
            clearInterval(mole);

            // Remove any remaining mole
            document.querySelectorAll('.hole').forEach(function(hole) {
                hole.innerHTML = '';
            });

            timer.innerText = "Game Over";
            timer.classList.add('game-over');

            strt.id = 'start';
        }

    }, 1000);
};