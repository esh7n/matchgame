// Fruits to match
const fruits = [
    { name: 'apple', file: 'apple-2327.svg' },
    { name: 'avocado', file: 'avocado-9624.svg' },
    { name: 'banana', file: 'banana-9625.svg' },
    { name: 'cherry', file: 'cherry-9617.svg' },
    { name: 'grapes', file: 'grapes-9616.svg' },
    { name: 'orange', file: 'orange-9623.svg' },
    { name: 'strawberry', file: 'strawberry-9619.svg' },
    { name: 'watermelon', file: 'watermelon-9621.svg' }
];

let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let startTime = null;
let timerInterval = null;
let canFlip = true;

// Initialize game
function initGame() {
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    canFlip = true;
    startTime = Date.now();

    updateDisplay();

    // Clear game board
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';

    // Create card pairs (fruit pairs)
    const cardData = [];
    fruits.forEach(fruit => {
        cardData.push({ fruit: fruit.name, file: fruit.file, pair: fruit.name });
        cardData.push({ fruit: fruit.name, file: fruit.file, pair: fruit.name });
    });

    // Shuffle cards
    const shuffled = cardData.sort(() => Math.random() - 0.5);

    // Create card elements
    shuffled.forEach((card, index) => {
        const cardElement = createCard(card, index);
        gameBoard.appendChild(cardElement);
        cards.push({ element: cardElement, ...card, index });
    });

    // Start timer
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    // Hide win message
    document.getElementById('winMessage').classList.add('hidden');
}

// Create a card element
function createCard(cardData, index) {
    const card = document.createElement('div');
    card.className = `card fruit-${cardData.fruit}`;
    card.dataset.index = index;
    card.dataset.fruit = cardData.fruit;
    card.dataset.pair = cardData.pair;
    card.dataset.file = cardData.file;

    const questionMark = document.createElement('span');
    questionMark.className = 'letter';
    questionMark.textContent = '?';
    card.appendChild(questionMark);

    const fruitImg = document.createElement('img');
    fruitImg.className = 'fruit-icon';
    fruitImg.src = `fruit_icon/${cardData.file}`;
    fruitImg.alt = cardData.fruit;
    fruitImg.style.display = 'none';
    card.appendChild(fruitImg);

    card.addEventListener('click', () => handleCardClick(card));

    return card;
}

// Handle card click
function handleCardClick(card) {
    if (!canFlip) return;
    if (card.classList.contains('flipped')) return;
    if (card.classList.contains('matched')) return;
    if (flippedCards.length >= 2) return;

    // Flip the card
    card.classList.add('flipped');
    const letterSpan = card.querySelector('.letter');
    const fruitImg = card.querySelector('.fruit-icon');
    letterSpan.style.display = 'none';
    fruitImg.style.display = 'block';

    flippedCards.push(card);

    // Check if two cards are flipped
    if (flippedCards.length === 2) {
        canFlip = false;
        moves++;
        updateDisplay();

        setTimeout(() => {
            checkMatch();
        }, 1000);
    }
}

// Check if flipped cards match
function checkMatch() {
    const [card1, card2] = flippedCards;
    const fruit1 = card1.dataset.fruit;
    const fruit2 = card2.dataset.fruit;

    // Check if they are a matching pair (same fruit)
    if (fruit1 === fruit2) {
        // Match found!
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        updateDisplay();

        // Check if game is complete
        if (matchedPairs === fruits.length) {
            endGame();
        }
    } else {
        // No match - flip back
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.querySelector('.letter').style.display = 'block';
        card1.querySelector('.fruit-icon').style.display = 'none';
        card2.querySelector('.letter').style.display = 'block';
        card2.querySelector('.fruit-icon').style.display = 'none';
    }

    resetFlippedCards();
    canFlip = true;
}

// Reset flipped cards array
function resetFlippedCards() {
    flippedCards = [];
}

// Update display
function updateDisplay() {
    document.getElementById('moves').textContent = moves;
    document.getElementById('matches').textContent = `${matchedPairs}/${fruits.length}`;
}

// Update timer
function updateTimer() {
    if (startTime) {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('timer').textContent =
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

// End game
function endGame() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    document.getElementById('finalMoves').textContent = moves;
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    document.getElementById('finalTime').textContent =
        `${minutes}:${seconds.toString().padStart(2, '0')}`;

    document.getElementById('winMessage').classList.remove('hidden');
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('resetBtn').addEventListener('click', initGame);
    document.getElementById('playAgainBtn').addEventListener('click', initGame);

    // About button functionality
    const aboutButton = document.querySelector('.cta-button');
    const aboutMessage = document.getElementById('aboutMessage');
    const closeAboutBtn = document.getElementById('closeAboutBtn');

    aboutButton.addEventListener('click', () => {
        aboutMessage.classList.remove('hidden');
    });

    closeAboutBtn.addEventListener('click', () => {
        aboutMessage.classList.add('hidden');
    });

    // Close about modal when clicking outside
    aboutMessage.addEventListener('click', (e) => {
        if (e.target === aboutMessage) {
            aboutMessage.classList.add('hidden');
        }
    });

    initGame();
});
