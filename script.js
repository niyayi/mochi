
const mochi = document.getElementById("mochi");
const message = document.getElementById("message");
const status = document.getElementById("status");

const expressions = {
    idle: "images/mochi_idle.png",
    happy: "images/mochi_happy.png",
    sleepy: "images/mochi_sleepy.png",
    eating: "images/mochi_eating.png",
    excited: "images/mochi_excited.png",
    wink: "images/mochi_wink.png"
};

function changeMochi(expression, newMessage, newStatus) {
    mochi.classList.add("changing");

    setTimeout(() => {
        mochi.src = expressions[expression];
        message.textContent = newMessage;
        status.textContent = newStatus;
        mochi.classList.remove("changing");
    }, 250);
}

// GREETING
const greetings = [
    "Hiii! I've been waiting for you!",
    "MY FAVOURITE HUMAN IS HERE!",
    "You came back!! I missed you ♡",
    "Welcome back! Have a little hug!",
    "Mochi is so happy to see you!"
];

changeMochi(
    "happy",
    greetings[Math.floor(Math.random() * greetings.length)],
    "A new day with you ♡"
);

// FOOD CHECK-IN
document.getElementById("ateYes").addEventListener("click", () => {
    document.getElementById("foodResponse").textContent =
        "YAYYY! Mochi is proud of you! ♡";

    changeMochi(
        "happy",
        "Good job eating something yummy!",
        "Mochi is proud of you!"
    );
});

document.getElementById("ateNo").addEventListener("click", () => {
    document.getElementById("foodResponse").textContent =
        "Please go grab something to eat! I'll wait ♡";

    changeMochi(
        "wink",
        "Go get yourself something yummy!",
        "Your little reminder to eat ♡"
    );
});

// WATER CHECK-IN
document.getElementById("waterYes").addEventListener("click", () => {
    document.getElementById("waterResponse").textContent =
        "Hydrated human!! Mochi approves 💧";

    changeMochi(
        "happy",
        "Look at you taking care of yourself!",
        "Mochi is very proud!"
    );
});

document.getElementById("waterNo").addEventListener("click", () => {
    document.getElementById("waterResponse").textContent =
        "Go have a glass of water for me! 💧";

    changeMochi(
        "wink",
        "Psst... water break!!",
        "Mochi says drink some water!"
    );
});

// MAIN BUTTONS
const loveMessages = [
    "Mochi loves you more!! 💚",
    "You're my favourite human!",
    "Sending you tiny dino hugs!",
    "You're my whole world ♡",
    "Mochi is blushing hehe!"
];

document.getElementById("loveButton").addEventListener("click", () => {
    const randomMessage =
        loveMessages[Math.floor(Math.random() * loveMessages.length)];

    changeMochi("happy", randomMessage, "Mochi feels so loved ♡");
});

document.getElementById("feedButton").addEventListener("click", () => {
    changeMochi(
        "eating",
        "YUMMM! Thank you for my apple 🍎",
        "Mochi is enjoying his snack!"
    );
});

const surprises = [
    "You're my favourite person.",
    "I found a little heart for you!",
    "Sending you the biggest hug!",
    "Today is better because of you!",
    "Mochi loves you forever!"
];

document.getElementById("surpriseButton").addEventListener("click", () => {
    const randomMessage =
        surprises[Math.floor(Math.random() * surprises.length)];

    changeMochi("excited", randomMessage, "A little surprise for you!");
});

document.getElementById("sleepButton").addEventListener("click", () => {
    changeMochi(
        "sleepy",
        "Shhh... Mochi is dreaming of you.",
        "Tiny nap time ☾"
    );
});

// ARCADE OPEN AND CLOSE
const arcade = document.getElementById("arcade");

document.getElementById("openArcade").addEventListener("click", () => {
    arcade.hidden = false;
    arcade.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    changeMochi(
        "excited",
        "YAY! PLAYTIME!",
        "Mochi wants to play with you!"
    );
});

document.getElementById("closeArcade").addEventListener("click", () => {
    stopHeartGame();
    stopDashGame();

    arcade.hidden = true;

    changeMochi(
        "happy",
        "That was fun! Let's play again soon!",
        "Mochi had the best time ♡"
    );
});

// GAME TABS
const gameTabs = document.querySelectorAll(".game-tab");

const gamePanels = {
    hearts: document.getElementById("heartsGame"),
    memory: document.getElementById("memoryGame"),
    dash: document.getElementById("dashGame")
};

gameTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        gameTabs.forEach(item => item.classList.remove("active"));
        tab.classList.add("active");

        Object.values(gamePanels).forEach(panel => {
            panel.hidden = true;
        });

        gamePanels[tab.dataset.game].hidden = false;

        stopHeartGame();
        stopDashGame();

        changeMochi(
            "excited",
            "Which game shall we play?",
            "Mochi is ready!"
        );
    });
});

// GAME 1: CATCH THE HEARTS
let heartScore = 0;
let heartSeconds = 20;
let heartTimer = null;
let heartRunning = false;

const heartArena = document.getElementById("heartArena");
const heartScoreText = document.getElementById("heartScore");
const heartTimeText = document.getElementById("heartTime");
const heartResult = document.getElementById("heartResult");
const startHearts = document.getElementById("startHearts");

function showHeart() {
    heartArena.innerHTML = "";

    const heart = document.createElement("button");
    heart.className = "heart-target";
    heart.textContent = "💗";

    heart.style.left = Math.random() * 80 + "%";
    heart.style.top = Math.random() * 75 + "%";

    heart.addEventListener("click", () => {
        if (!heartRunning) return;

        heartScore++;
        heartScoreText.textContent = heartScore;

        changeMochi(
            "excited",
            "YAYYY! You caught one!",
            "Mochi is cheering for you!"
        );

        showHeart();
    });

    heartArena.appendChild(heart);
}

function stopHeartGame() {
    heartRunning = false;
    clearInterval(heartTimer);
    heartTimer = null;
}

function endHeartGame() {
    stopHeartGame();

    heartArena.innerHTML = "<p id='heartHint'>Time's up! 💗</p>";

    heartResult.textContent =
        `You caught ${heartScore} hearts! Mochi loves you!`;

    changeMochi(
        "happy",
        "YOU DID IT!!",
        "Mochi is so proud of you!"
    );

    startHearts.disabled = false;
}

startHearts.addEventListener("click", () => {
    stopHeartGame();

    heartScore = 0;
    heartSeconds = 20;
    heartRunning = true;

    heartScoreText.textContent = "0";
    heartTimeText.textContent = "20";
    heartResult.textContent = "";

    startHearts.disabled = true;

    showHeart();

    heartTimer = setInterval(() => {
        heartSeconds--;
        heartTimeText.textContent = heartSeconds;

        if (heartSeconds <= 0) {
            endHeartGame();
        }
    }, 1000);
});

// GAME 2: MEMORY MATCH
const memorySymbols = ["💚", "🍓", "⭐", "🍎"];

let memoryCards = [];
let firstCard = null;
let lockMemory = false;
let memoryMoves = 0;
let matchedPairs = 0;

const memoryBoard = document.getElementById("memoryBoard");

function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function startMemoryGame() {
    memoryCards = shuffle([...memorySymbols, ...memorySymbols]);

    firstCard = null;
    lockMemory = false;
    memoryMoves = 0;
    matchedPairs = 0;

    document.getElementById("memoryMoves").textContent = "0";
    document.getElementById("memoryResult").textContent = "";

    memoryBoard.innerHTML = "";

    memoryCards.forEach((symbol, index) => {
        const card = document.createElement("button");

        card.className = "memory-card";
        card.textContent = "?";
        card.dataset.symbol = symbol;
        card.dataset.index = index;

        card.addEventListener("click", () => flipCard(card));

        memoryBoard.appendChild(card);
    });
}

function flipCard(card) {
    if (
        lockMemory ||
        card.classList.contains("matched") ||
        card.textContent !== "?"
    ) {
        return;
    }

    card.textContent = card.dataset.symbol;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    memoryMoves++;

    document.getElementById("memoryMoves").textContent = memoryMoves;

    if (firstCard.dataset.symbol === card.dataset.symbol) {
        firstCard.classList.add("matched");
        card.classList.add("matched");

        firstCard = null;
        matchedPairs++;

        changeMochi(
            "happy",
            "A MATCH!! You're so good!",
            "Mochi is cheering!"
        );

        if (matchedPairs === 4) {
            document.getElementById("memoryResult").textContent =
                `YOU WON! You did it in ${memoryMoves} moves! ♡`;

            changeMochi(
                "excited",
                "YOU FOUND THEM ALL!",
                "Memory champion!!"
            );
        }
    } else {
        lockMemory = true;

        const previousCard = firstCard;
        firstCard = null;

        setTimeout(() => {
            previousCard.textContent = "?";
            card.textContent = "?";
            lockMemory = false;
        }, 800);
    }
}

document.getElementById("startMemory").addEventListener(
    "click",
    startMemoryGame
);

startMemoryGame();

// GAME 3: DINO DASH
const dashCanvas = document.getElementById("dashCanvas");
const dashCtx = dashCanvas.getContext("2d");

const dashScoreText = document.getElementById("dashScore");
const dashBestText = document.getElementById("dashBest");
const dashMessage = document.getElementById("dashMessage");
const dashStart = document.getElementById("startDash");

let dashRunning = false;
let dashAnimation = null;
let dashScore = 0;
let dashSpeed = 4;
let dashFrame = 0;
let dashObstacles = [];
let dashHearts = [];

let dashBest = 0;

const groundY = 190;

const runner = {
    x: 65,
    y: 145,
    width: 48,
    height: 45,
    velocity: 0,
    jumping: false
};

function drawDashScene() {
    const ctx = dashCtx;

    ctx.clearRect(0, 0, 600, 230);

    // SKY
    ctx.fillStyle = "#e8edcf";
    ctx.fillRect(0, 0, 600, 230);

    // CLOUDS
    ctx.fillStyle = "#fffaf0";

    ctx.fillRect(80, 35, 45, 12);
    ctx.fillRect(95, 25, 25, 12);

    ctx.fillRect(390, 55, 55, 12);
    ctx.fillRect(405, 43, 25, 12);

    // GROUND
    ctx.fillStyle = "#9aab78";
    ctx.fillRect(0, groundY, 600, 5);

    ctx.fillStyle = "#71865b";

    for (let i = 0; i < 15; i++) {
        const x = i * 55 - (dashFrame * dashSpeed) % 55;
        ctx.fillRect(x, groundY + 12, 20, 3);
    }

    // MOCHI
    if (mochi.complete && mochi.naturalWidth > 0) {
        ctx.drawImage(
            mochi,
            runner.x,
            runner.y,
            runner.width,
            runner.height
        );
    } else {
        ctx.fillStyle = "#9fc66b";
        ctx.fillRect(
            runner.x,
            runner.y,
            runner.width,
            runner.height
        );
    }

    // OBSTACLES
    dashObstacles.forEach(obstacle => {
        if (obstacle.type === "cactus") {
            ctx.fillStyle = "#547c45";

            ctx.fillRect(obstacle.x + 10, obstacle.y, 16, 38);
            ctx.fillRect(obstacle.x, obstacle.y + 12, 12, 8);
            ctx.fillRect(obstacle.x + 25, obstacle.y + 18, 12, 8);
        } else {
            ctx.fillStyle = "#9b8064";

            ctx.fillRect(obstacle.x, obstacle.y + 12, 34, 24);
            ctx.fillRect(obstacle.x + 7, obstacle.y + 5, 20, 15);
        }
    });

    // HEARTS
    ctx.font = "23px monospace";

    dashHearts.forEach(heart => {
        ctx.fillText("💗", heart.x, heart.y);
    });
}

function dashJump() {
    if (!dashRunning) return;

    if (!runner.jumping) {
        runner.velocity = -10;
        runner.jumping = true;
    }
}

function dashCollision(a, b) {
    return (
        a.x + 8 < b.x + b.width - 5 &&
        a.x + a.width - 8 > b.x + 5 &&
        a.y + 5 < b.y + b.height &&
        a.y + a.height - 5 > b.y
    );
}

function updateDash() {
    if (!dashRunning) return;

    dashFrame++;

    // GRAVITY AND JUMPING
    runner.velocity += 0.5;
    runner.y += runner.velocity;

    if (runner.y >= 145) {
        runner.y = 145;
        runner.velocity = 0;
        runner.jumping = false;
    }

    // CREATE OBSTACLES
    const obstacleInterval = Math.max(
        45,
        90 - Math.floor(dashScore / 5)
    );

    if (dashFrame % obstacleInterval === 0) {
        const type = Math.random() > 0.5 ? "cactus" : "rock";

        dashObstacles.push({
            x: 610,
            y: type === "cactus" ? 152 : 154,
            width: 38,
            height: 38,
            type: type
        });
    }

    // CREATE HEARTS
    if (dashFrame % 100 === 0) {
        dashHearts.push({
            x: 610,
            y: 105 + Math.random() * 30,
            width: 25,
            height: 25
        });
    }

    // MOVE OBSTACLES
    dashObstacles.forEach(obstacle => {
        obstacle.x -= dashSpeed;

        if (dashCollision(runner, obstacle)) {
            endDash();
        }
    });

    dashObstacles = dashObstacles.filter(
        obstacle => obstacle.x > -50
    );

    if (!dashRunning) return;

    // MOVE AND COLLECT HEARTS
    dashHearts.forEach(heart => {
        heart.x -= dashSpeed;

        if (!heart.collected && dashCollision(runner, heart)) {
            heart.collected = true;

            dashScore += 5;
            dashScoreText.textContent = dashScore;

            changeMochi(
                "excited",
                "A HEART!! THANK YOU!",
                "Mochi found a little love!"
            );
        }
    });

    dashHearts = dashHearts.filter(
        heart => heart.x > -40 && !heart.collected
    );

    // SCORE
    if (dashFrame % 10 === 0) {
        dashScore++;
        dashScoreText.textContent = dashScore;
    }

    // INCREASING SPEED
    dashSpeed = 4 + Math.min(5, dashScore / 100);

    drawDashScene();

    if (dashRunning) {
        dashAnimation = requestAnimationFrame(updateDash);
    }
}

function stopDashGame() {
    dashRunning = false;

    if (dashAnimation !== null) {
        cancelAnimationFrame(dashAnimation);
        dashAnimation = null;
    }
}

function endDash() {
    stopDashGame();

    if (dashScore > dashBest) {
        dashBest = dashScore;
        dashBestText.textContent = dashBest;
    }

    dashMessage.textContent =
        `GAME OVER! You scored ${dashScore}! 💚`;

    dashStart.textContent = "Play again ♡";

    changeMochi(
        "sleepy",
        "PHEW! That was a workout!",
        "Mochi needs a tiny rest!"
    );

    drawDashScene();
}

function startDashGame() {
    stopDashGame();

    dashScore = 0;
    dashSpeed = 4;
    dashFrame = 0;

    dashObstacles = [];
    dashHearts = [];

    runner.y = 145;
    runner.velocity = 0;
    runner.jumping = false;

    dashScoreText.textContent = "0";
    dashMessage.textContent = "GO GO GO!!";
    dashStart.textContent = "Restart game";

    changeMochi(
        "excited",
        "LET'S GOOOO!",
        "Mochi is running with you!"
    );

    dashRunning = true;
    updateDash();
}

// START BUTTON
dashStart.addEventListener("click", startDashGame);

// KEYBOARD CONTROLS
document.addEventListener("keydown", event => {
    if (
        event.code === "Space" ||
        event.code === "ArrowUp"
    ) {
        if (dashRunning) {
            event.preventDefault();
            dashJump();
        }
    }
});

// TAP OR CLICK TO JUMP
dashCanvas.addEventListener("pointerdown", dashJump);

// DRAW INITIAL GAME SCREEN
drawDashScene();
