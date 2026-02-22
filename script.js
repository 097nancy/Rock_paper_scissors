
const scoreboard = document.getElementById('scoreboard');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const hurrayScreen = document.getElementById('hurray-screen');
const rulesModal = document.getElementById('rules-modal');
const nextBtn = document.getElementById('next-btn');

const userScoreEl = document.getElementById('user-score');
const computerScoreEl = document.getElementById('computer-score');

const userPickDiv = document.getElementById('user-pick');
const pcPickDiv = document.getElementById('pc-pick');
const winText = document.getElementById('win-text');
const againstText = document.getElementById('against-text');
const playAgainBtn = document.querySelector('.result-text .play-again-btn');


let userScore = parseInt(localStorage.getItem('userScore')) || 0;
let computerScore = parseInt(localStorage.getItem('computerScore')) || 0;


userScoreEl.innerText = userScore;
computerScoreEl.innerText = computerScore;


const choices = {
    rock: {
        html: `<div class="icon-border rock-border"><div class="icon-white"><img src="https://img.icons8.com/ios-filled/50/000000/rock.png"></div></div>`,
        beats: 'scissors'
    },
    paper: {
        html: `<div class="icon-border paper-border"><div class="icon-white"><img src="https://img.icons8.com/ios-filled/50/000000/paper.png"></div></div>`,
        beats: 'rock'
    },
    scissors: {
        html: `<div class="icon-border scissors-border"><div class="icon-white"><img src="https://img.icons8.com/ios-filled/50/000000/cut.png"></div></div>`,
        beats: 'paper'
    }
};


function playGame(userChoice) {
 
    const keys = Object.keys(choices);
    const pcChoice = keys[Math.floor(Math.random() * keys.length)];

   
    let result = '';
    if (userChoice === pcChoice) {
        result = 'TIE';
    } else if (choices[userChoice].beats === pcChoice) {
        result = 'WIN';
        userScore++;
        localStorage.setItem('userScore', userScore);
    } else {
        result = 'LOST';
        computerScore++;
        localStorage.setItem('computerScore', computerScore);
    }

  
    userScoreEl.innerText = userScore;
    computerScoreEl.innerText = computerScore;

  
    userPickDiv.innerHTML = choices[userChoice].html;
    userPickDiv.className = 'picked-circle'; 
    
    pcPickDiv.innerHTML = choices[pcChoice].html;
    pcPickDiv.className = 'picked-circle'; 

    
    againstText.style.display = 'block';

   
    cleanAnimation(userPickDiv);
    cleanAnimation(pcPickDiv);

    if (result === 'WIN') {
        winText.innerText = "YOU WIN";
        playAgainBtn.innerText = "PLAY AGAIN";
        
        
        userPickDiv.classList.add('winner-pulse');
        addRingElements(userPickDiv); 

       
        nextBtn.style.display = 'block';

    } else if (result === 'LOST') {
        winText.innerText = "YOU LOST";
        playAgainBtn.innerText = "PLAY AGAIN";
        
      
        pcPickDiv.classList.add('winner-pulse');
        addRingElements(pcPickDiv);

      
        nextBtn.style.display = 'none';

    } else {
     
        winText.innerText = "TIE UP";
        playAgainBtn.innerText = "REPLAY";
        againstText.style.display = 'none'; 
        nextBtn.style.display = 'none';
    }

    gameScreen.style.display = 'none';
    resultScreen.style.display = 'flex';
}


function addRingElements(element) {
    const ring3 = document.createElement('div');
    ring3.classList.add('ring-3');
    element.appendChild(ring3);
}


function cleanAnimation(element) {
    const ring = element.querySelector('.ring-3');
    if (ring) ring.remove();
    element.classList.remove('winner-pulse');
}



function playAgain() {
    resultScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    nextBtn.style.display = 'none';
}

function showHurray() {
   
    scoreboard.style.display = 'none'; 
    gameScreen.style.display = 'none';
    resultScreen.style.display = 'none';
    
   
    hurrayScreen.style.display = 'block';
    nextBtn.style.display = 'none';
}

function resetGame() {
   
    hurrayScreen.style.display = 'none';
    scoreboard.style.display = 'flex'; 
    gameScreen.style.display = 'block';

}


function toggleRules() {
    if (rulesModal.style.display === 'block') {
        rulesModal.style.display = 'none';
    } else {
        rulesModal.style.display = 'block';
    }
}