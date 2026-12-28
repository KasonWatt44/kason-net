const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const WINNING_SCORE = 10;

// Ball properties
let ballX = 400;
let ballY = 250;
let ballSpeedX = 4;
let ballSpeedY = 3;

const ballRadius = 8;

// Paddle properties
let leftPaddleY = 200;
let rightPaddleY = 200;

const paddleWidth = 10;
const paddleHeight = 100;
const paddleSpeed = 6;

// Scores
let leftScore = 0;
let rightScore = 0;

// Game settings
let gameMode = "cpu";
let gameState = "ready";
let winner = "";

// CPU difficulty settings
const cpuSpeed = 2.5;
const cpuReactionFrames = 12;

let cpuReactionCounter = 0;
let cpuTargetY = 250;

// Countdown
let countdownValue = 3;
let countdownTimer = null;

// Keyboard input
const keys = {};

document.addEventListener("keydown", (event) => {
    keys[event.key] = true;

    if (["ArrowUp", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
    }
});

document.addEventListener("keyup", (event) => {
    keys[event.key] = false;
});

// Mode selection
document.getElementById("cpuMode").addEventListener("click", () => {
    gameMode = "cpu";

    document.getElementById("modeDisplay").textContent =
        "Game mode selected: Player vs CPU";

    restartGame();
});

document.getElementById("pvpMode").addEventListener("click", () => {
    gameMode = "pvp";

    document.getElementById("modeDisplay").textContent =
        "Game mode selected: Player vs Player";

    restartGame();
});

// Play button
document.getElementById("playNow").addEventListener("click", startCountdown);

// Restart button
document.getElementById("restartGame").addEventListener("click", restartGame);

// Reset ball position
function resetBall() {
    ballX = canvas.width / 2;
    ballY = canvas.height / 2;

    ballSpeedX = Math.random() < 0.5 ? -4 : 4;
    ballSpeedY = Math.random() < 0.5 ? -3 : 3;
}

// Restart match
function restartGame() {
    if (countdownTimer !== null) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }

    leftScore = 0;
    rightScore = 0;

    leftPaddleY = 200;
    rightPaddleY = 200;

    winner = "";

    gameState = "ready";
    countdownValue = 3;

    cpuReactionCounter = 0;
    cpuTargetY = canvas.height / 2;

    resetBall();

    document.getElementById("playNow").disabled = false;
}

// Start countdown
function startCountdown() {
    if (gameState !== "ready") return;

    gameState = "countdown";
    countdownValue = 3;

    document.getElementById("playNow").disabled = true;

    countdownTimer = setInterval(() => {
        countdownValue--;

        if (countdownValue <= 0) {
            clearInterval(countdownTimer);
            countdownTimer = null;

            gameState = "playing";
        }
    }, 1000);
}

// Update game state
function update() {
    if (gameState !== "playing") return;

    // Player 1 movement
    if (keys["w"] || keys["W"]) {
        leftPaddleY -= paddleSpeed;
    }

    if (keys["s"] || keys["S"]) {
        leftPaddleY += paddleSpeed;
    }

    // Player 2 or CPU movement
    if (gameMode === "pvp") {

        if (keys["ArrowUp"]) {
            rightPaddleY -= paddleSpeed;
        }

        if (keys["ArrowDown"]) {
            rightPaddleY += paddleSpeed;
        }

    } else {

        cpuReactionCounter++;

        // CPU updates its target periodically
        if (cpuReactionCounter >= cpuReactionFrames) {
            cpuReactionCounter = 0;

            if (ballSpeedX > 0) {
                // Ball traveling toward CPU
                // Add randomness to simulate imperfect aim
                cpuTargetY = ballY + (Math.random() * 100 - 50);
            } else {
                // Ball traveling away
                // Return toward the center
                cpuTargetY = canvas.height / 2;
            }
        }

        const paddleCenter = rightPaddleY + paddleHeight / 2;
        const difference = cpuTargetY - paddleCenter;

        // Move toward target with limited speed
        if (Math.abs(difference) > 15) {
            rightPaddleY += Math.sign(difference) * cpuSpeed;
        }
    }

    // Keep paddles inside canvas
    leftPaddleY = Math.max(
        0,
        Math.min(canvas.height - paddleHeight, leftPaddleY)
    );

    rightPaddleY = Math.max(
        0,
        Math.min(canvas.height - paddleHeight, rightPaddleY)
    );

    // Move ball
    ballX += ballSpeedX;
    ballY += ballSpeedY;

    // Top and bottom collisions
    if (
        ballY + ballRadius >= canvas.height ||
        ballY - ballRadius <= 0
    ) {
        ballSpeedY *= -1;
    }

    // Left paddle collision
    if (
        ballSpeedX < 0 &&
        ballX - ballRadius <= 20 + paddleWidth &&
        ballX + ballRadius >= 20 &&
        ballY + ballRadius >= leftPaddleY &&
        ballY - ballRadius <= leftPaddleY + paddleHeight
    ) {
        ballX = 20 + paddleWidth + ballRadius;
        ballSpeedX *= -1;
    }

    // Right paddle collision
    if (
        ballSpeedX > 0 &&
        ballX + ballRadius >= 770 &&
        ballX - ballRadius <= 770 + paddleWidth &&
        ballY + ballRadius >= rightPaddleY &&
        ballY - ballRadius <= rightPaddleY + paddleHeight
    ) {
        ballX = 770 - ballRadius;
        ballSpeedX *= -1;
    }

    // Right player scores
    if (ballX + ballRadius < 0) {
        rightScore++;

        if (rightScore >= WINNING_SCORE) {
            gameState = "gameover";

            winner = gameMode === "cpu"
                ? "CPU Wins!"
                : "Player 2 Wins!";
        } else {
            resetBall();
        }
    }

    // Left player scores
    if (ballX - ballRadius > canvas.width) {
        leftScore++;

        if (leftScore >= WINNING_SCORE) {
            gameState = "gameover";
            winner = "Player 1 Wins!";
        } else {
            resetBall();
        }
    }
}

// Draw game
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";

    // Draw paddles
    ctx.fillRect(20, leftPaddleY, paddleWidth, paddleHeight);
    ctx.fillRect(770, rightPaddleY, paddleWidth, paddleHeight);

    // Center line
    ctx.beginPath();
    ctx.setLineDash([10, 10]);
    ctx.moveTo(400, 0);
    ctx.lineTo(400, 500);
    ctx.strokeStyle = "white";
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw ball
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fill();

    // Draw scores
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText(leftScore, 300, 50);
    ctx.fillText(rightScore, 500, 50);

    // Ready screen
    if (gameState === "ready") {
        ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "white";
        ctx.font = "36px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "Ready to Play?",
            canvas.width / 2,
            canvas.height / 2
        );
    }

    // Countdown screen
    if (gameState === "countdown") {
        ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "white";
        ctx.font = "80px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            countdownValue,
            canvas.width / 2,
            canvas.height / 2
        );
    }

    // Game-over screen
    if (gameState === "gameover") {
        ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "white";
        ctx.font = "48px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            winner,
            canvas.width / 2,
            230
        );

        ctx.font = "22px Arial";

        ctx.fillText(
            "Click Restart Game to play again",
            canvas.width / 2,
            280
        );
    }
}

// Main game loop
function gameLoop() {
    update();
    draw();

    requestAnimationFrame(gameLoop);
}

// Start rendering
gameLoop();
      