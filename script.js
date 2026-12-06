 
// ==========================================
// POP A LUCK - GAME JAVASCRIPT
// ==========================================

// 1. Get HTML elements
const startButton = document.getElementById("start-button");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const gameMessage = document.getElementById("game-message");
const holes = document.querySelectorAll(".hole");

// 2. Game variables
let score = 0;
let timeLeft = 30;
let gameActive = false;

let gameTimer = null;
let popTimer = null;
let nextPopTimer = null;

let activeHole = null;


// ==========================================
// 3. START OR RESTART THE GAME
// ==========================================

function startGame() {
    

    // Stop any previous game timers
    clearInterval(gameTimer);
    clearTimeout(popTimer);
    clearTimeout(nextPopTimer);
    
    // Play game start sound
playSound(startSound);

    // Reset game variables
    score = 0;
    timeLeft = 30;
    gameActive = true;
    activeHole = null;

    // Reset the display
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;
    gameMessage.textContent = "";

    // Hide all Lucky balls
    holes.forEach(hole => {
        hole.classList.remove("active");
    });

    // Change button text
    startButton.textContent = "Restart Game";

    // Start the countdown
    gameTimer = setInterval(countdown, 1000);

    // Start popping Lucky balls
    scheduleNextPop();
}


// ==========================================
// 4. COUNTDOWN TIMER
// ==========================================

function countdown() {

    if (!gameActive) return;

    // Reduce the remaining time by 1 second
    timeLeft--;

    // Update the timer display
    timerDisplay.textContent = timeLeft;

    // Stop the game when time reaches zero
    if (timeLeft <= 0) {
        endGame();
    }
}


// ==========================================
// 5. RANDOM BALL APPEARANCE
// ==========================================

function scheduleNextPop() {

    // Don't continue if the game has ended
    if (!gameActive) return;

    // Random delay between 500 and 1000 milliseconds
    const randomDelay = Math.floor(Math.random() * 500) + 500;

    nextPopTimer = setTimeout(() => {

        // Select a random hole
        showRandomBall();

    }, randomDelay);
}


function showRandomBall() {

    if (!gameActive) return;

    // Get available holes (excluding the previous active hole)
    let availableHoles = Array.from(holes).filter(
        hole => hole !== activeHole
    );

    // Choose one random hole
    const randomIndex = Math.floor(
        Math.random() * availableHoles.length
    );

    activeHole = availableHoles[randomIndex];

    // Make the Lucky ball appear
    activeHole.classList.add("active");
playSound(popSound);
    // Keep the ball visible for a random duration
    const visibleDuration = Math.floor(Math.random() * 600) + 700;

    // Hide the ball after its display duration
    popTimer = setTimeout(() => {

        hideBall();

        // Schedule the next random appearance
        scheduleNextPop();

    }, visibleDuration);
}


// ==========================================
// 6. HIDE THE CURRENT BALL
// ==========================================

function hideBall() {

    if (activeHole) {

        // Remove the active class to hide the ball
        activeHole.classList.remove("active");

        // Reset the active hole
        activeHole = null;
    }
}


// ==========================================
// 7. CLICK THE BALL TO EARN POINTS
// ==========================================

holes.forEach(hole => {

    const ball = hole.querySelector(".lucky-ball");

    ball.addEventListener("click", () => {

        // Only allow scoring while the game is active
        if (!gameActive) return;

        // Only score if this ball is currently visible
        if (!hole.classList.contains("active")) return;

        // Increase the player's score
        score++;

        // Update the score display
        scoreDisplay.textContent = score;

        // Cancel the current ball's hiding timer
        clearTimeout(popTimer);

        // Hide the clicked ball
        hideBall();

        // Cancel any pending appearance
        clearTimeout(nextPopTimer);

        // Schedule the next ball
        scheduleNextPop();

    });

});


// ==========================================
// 8. END THE GAME
// ==========================================

function endGame() {

    // Mark the game as inactive
    gameActive = false;

    // Stop all timers
    clearInterval(gameTimer);
    clearTimeout(popTimer);
    clearTimeout(nextPopTimer);

    // Hide any remaining Lucky balls
    hideBall();

    // Display the final score and message
    gameMessage.innerHTML = `
        <h2>🎉 Game Over! 🎉</h2>
        <p>Your Final Score: ${score}</p>
        <p>${getFinalMessage(score)}</p>
    `;

    // Update the button
    startButton.textContent = "Play Again";
}


// ==========================================
// 9. FUN MESSAGES BASED ON FINAL SCORE
// ==========================================

function getFinalMessage(score) {

    if (score === 0) {
        return "Oops! The Lucky balls were too lucky for you! 😂";
    }

    else if (score <= 5) {
        return "Not bad! Your luck is just warming up! 🍀";
    }

    else if (score <= 10) {
        return "Nice! You're getting the hang of it! 🎯";
    }

    else if (score <= 20) {
        return "Amazing! You've got some serious lucky fingers! 🔥";
    }

    else {
        return "INCREDIBLE! You're the ultimate Luck Master! 👑";
    }
}


// ==========================================
// 10. START BUTTON EVENT
// ==========================================

// Clicking the button starts or restarts the game
startButton.addEventListener("click", startGame);

// ==========================================
// SOUND EFFECTS
// ==========================================

// Game start sound
const startSound = new Audio("sounds/game-start.mp3");

// Lucky ball popping sound
const popSound = new Audio("sounds/pop.mp3");

// Set sound volumes
startSound.volume = 0.5;
popSound.volume = 0.7;

// Function to play sounds
function playSound(sound) {
    sound.currentTime = 0;

    sound.play().catch(error => {
        console.log("Sound playback failed:", error);
    });
}
