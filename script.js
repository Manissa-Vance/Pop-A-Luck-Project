// ==========================================
// POP A LUCK - GAME JAVASCRIPT
// ==========================================

// 1. Get HTML elements
const startButton = document.getElementById("start-button");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const gameMessage = document.getElementById("game-message");
const holes = document.querySelectorAll(".hole");

// 2. Sound effects
const startSound = new Audio("./game-start.mp3");
const popSound = new Audio("./pop.mp3");

startSound.preload = "auto";
popSound.preload = "auto";
startSound.volume = 0.5;
popSound.volume = 0.7;

function playSound(sound) {
    sound.currentTime = 0;
    const playback = sound.play();

    if (playback && typeof playback.catch === "function") {
        playback.catch(error => {
            console.warn("Sound could not play:", error);
        });
    }
}

// 3. Game variables
let score = 0;
let timeLeft = 30;
let gameActive = false;

let gameTimer = null;
let popTimer = null;
let nextPopTimer = null;
let activeHole = null;

// ==========================================
// 4. START OR RESTART THE GAME
// ==========================================

function startGame() {
    // Stop any previous game timers
    clearInterval(gameTimer);
    clearTimeout(popTimer);
    clearTimeout(nextPopTimer);

    // Reset the game
    score = 0;
    timeLeft = 30;
    gameActive = true;
    activeHole = null;

    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;
    gameMessage.textContent = "";

    // Hide all Lucky balls
    holes.forEach(hole => hole.classList.remove("active"));

    startButton.textContent = "Restart Game";

    // Play the start sound after the user's button click
    playSound(startSound);

    gameTimer = setInterval(countdown, 1000);
    scheduleNextPop();
}

// ==========================================
// 5. COUNTDOWN TIMER
// ==========================================

function countdown() {
    if (!gameActive) return;

    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        endGame();
    }
}

// ==========================================
// 6. RANDOM BALL APPEARANCE
// ==========================================

function scheduleNextPop() {
    if (!gameActive) return;

    const randomDelay = Math.floor(Math.random() * 500) + 500;

    nextPopTimer = setTimeout(() => {
        showRandomBall();
    }, randomDelay);
}

function showRandomBall() {
    if (!gameActive) return;

    const availableHoles = Array.from(holes).filter(
        hole => hole !== activeHole
    );

    if (availableHoles.length === 0) return;

    const randomIndex = Math.floor(Math.random() * availableHoles.length);
    activeHole = availableHoles[randomIndex];

    activeHole.classList.add("active");

    // The start-button click unlocks audio in most browsers.
    playSound(popSound);

    const visibleDuration = Math.floor(Math.random() * 600) + 700;

    popTimer = setTimeout(() => {
        hideBall();
        scheduleNextPop();
    }, visibleDuration);
}

// ==========================================
// 7. HIDE THE CURRENT BALL
// ==========================================

function hideBall() {
    if (activeHole) {
        activeHole.classList.remove("active");
        activeHole = null;
    }
}

// ==========================================
// 8. CLICK THE BALL TO EARN POINTS
// ==========================================

holes.forEach(hole => {
    const ball = hole.querySelector(".lucky-ball");

    ball.addEventListener("click", () => {
        if (!gameActive || !hole.classList.contains("active")) return;

        score++;
        scoreDisplay.textContent = score;

        clearTimeout(popTimer);
        hideBall();

        clearTimeout(nextPopTimer);
        scheduleNextPop();
    });
});

// ==========================================
// 9. END THE GAME
// ==========================================

function endGame() {
    gameActive = false;

    clearInterval(gameTimer);
    clearTimeout(popTimer);
    clearTimeout(nextPopTimer);

    hideBall();

    gameMessage.innerHTML = `
        <h2>🎉 Game Over! 🎉</h2>
        <p>Your Final Score: ${score}</p>
        <p>${getFinalMessage(score)}</p>
    `;

    startButton.textContent = "Play Again";
}

// ==========================================
// 10. FINAL MESSAGE BASED ON SCORE
// ==========================================

function getFinalMessage(finalScore) {
    if (finalScore === 0) {
        return "Oops! The Lucky balls were too lucky for you! 😂";
    } else if (finalScore <= 5) {
        return "Not bad! Your luck is just warming up! 🍀";
    } else if (finalScore <= 10) {
        return "Nice! You're getting the hang of it! 🎯";
    } else if (finalScore <= 20) {
        return "Amazing! You've got some serious lucky fingers! 🔥";
    }

    return "INCREDIBLE! You're the ultimate Luck Master! 👑";
}

// ==========================================
// 11. START BUTTON EVENT
// ==========================================

startButton.addEventListener("click", startGame);
