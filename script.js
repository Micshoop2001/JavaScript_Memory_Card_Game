//define game data
const gameBoard = document.getElementById("game-board");
const restartBtn = document.getElementById("restart-btn");

const icons = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍒"];

let cards = [...icons, ...icons]; // duplicate icons for pairs

// shuffle cards using Fisher-Yates algorithm

const shuffle = (array) => {
  return array.sort(() => Math.random() - 0.5);
};

//Render the game board

const createBoard = () => {
  gameBoard.innerHTML = ""; //clears previous board
  const shuffledCards = shuffle(cards);
  shuffledCards.forEach((icon) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.textContent = icon;
    card.dataset.icon = icon; // store icon in dataset for matching
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
};

createBoard();

//Flip card logic
let flippedCards = []; // store currently flipped cards
let lockBoard = false; // prevent clicking during evaluation

const flipCard = () => {
  if (lockBoard || this.classList.contains("flipped")) return;
  this.classList.add("flipped"); // prevent double click
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
};

//Matching logic & score

let attempts = 0;

const scoreDisplay = document.createElement("p");
document.body.insertBefore(scoreDisplay, restartBtn);

function updateScore() {
  scoreDisplay.textContent = `Attempts: ${attempts}`;
}

updateScore();

const checkMatch = () => {
  const [card1, card2] = flippedCards;
  attempts++;
  updateScore();
  if (card1.dataset.icon === card2.dataset.icon) {
    // Match found, keep cards flipped
    flippedCards = [];
    checkWin();
  } else {
    // No match, flip cards back after a short delay
    lockBoard = true;
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
      lockBoard = false;
    }, 1000);
  }
};

restartBtn.addEventListener("click", () => {
  attempts = 0;
  updateScore();
  flippedCards = [];
  lockBoard = false;
  createBoard();
});

//Win condition
const checkWin = () => {
  const allFlipped = document
    .querySelectorAll(".card.flipped")
    .every((card) => card.classList.contains("flipped"));
  if (allFlipped) {
    setTimeout(() => {
      alert(`Congratulations! You won in ${attempts} attempts!`);
    }, 300);
  }
};
