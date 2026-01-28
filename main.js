var images = [ {
        name:"chili",
        img:"images/chili.png"
    },
    {
        name:"grapes",
        img:"images/grapes.png"
    },{
        name:"lemon",
        img:"images/lemon.png"
    },{
        name:"orange",
        img:"images/orange.png"
    },{
        name:"pineapple",
        img:"images/pineapple.png"
    },{
        name:"strawberry",
        img:"images/strawberry.png"
    },
    {
        name:"tomato",
        img:"images/tomato.png"
    },{
        name:"watermelon",
        img:"images/watermelon.png"
    },{
        name:"cherries",
        img:"images/cherries.png"
    },
];

var firstCard = null;
var secondCard = null;
var canFlip = true;
var matches = 0;
var moves = 0;
var seconds = 0;
var timerRunning = false;
var timerInterval;

function startGame() {
    var gameBoard = document.getElementById("gameBoard");
    gameBoard.innerHTML = "";

    var cardImages = images.concat(images);
    cardImages.sort(() => Math.random() - 0.5);

    cardImages.forEach(image => {
        var card = document.createElement("div");
        card.className = "card";
        card.dataset.image = image.name;
        card.innerHTML = `
            <div class="card-front"><i class="fas fa-heart"></i></div>
            <div class="card-back"> <img src="${image.img}" alt="${image.name}"></div>
        `;
        card.onclick = flipCard;
        gameBoard.appendChild(card);
    });

    firstCard = null;
    secondCard = null;
    canFlip = true;
    matches = 0;
    moves = 0;
    seconds = 0;
    timerRunning = false;

    updateStats();
    clearInterval(timerInterval);
}

function flipCard() {
    if (!canFlip || this.classList.contains("flipped") || this.classList.contains("matched")) return;
    if (!timerRunning) startTimer();

    this.classList.add("flipped");

    if (!firstCard) {
        firstCard = this;
    } else {
        secondCard = this;
        canFlip = false;
        moves++;
        updateStats();
        checkMatch();
    }
}

function checkMatch() {
    if (firstCard.dataset.image === secondCard.dataset.image) {
        setTimeout(() => {
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");
            matches++;
            updateStats();
            resetCards();
            if (matches === 9) endGame();
        }, 500);
    } else {
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetCards();
        }, 1000);
    }
}

function resetCards() {
    firstCard = null;
    secondCard = null;
    canFlip = true;
}

function startTimer() {
    timerRunning = true;
    timerInterval = setInterval(() => {
        seconds++;
        updateStats();
    }, 1000);
}

function updateStats() {
    document.getElementById("moves").textContent = moves;
    document.getElementById("matches").textContent = matches + "/9";

    var mins = Math.floor(seconds / 60);
    var secs = seconds % 60;
    if (secs < 10) secs = "0" + secs;
    document.getElementById("time").textContent = `${mins}:${secs}`;
}

function endGame() {
    clearInterval(timerInterval);
    document.getElementById("finalMoves").textContent = moves;
    document.getElementById("finalTime").textContent =
        document.getElementById("time").textContent;
    document.getElementById("winModal").classList.add("show");
}

function newGame() {
    document.getElementById("winModal").classList.remove("show");
    clearInterval(timerInterval);
    startGame();
}

startGame();