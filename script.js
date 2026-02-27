/**
 * Lógica do Jogo da Memória
 * Preparado para expansão e integração com API
 */

const gameConfig = {
    // Array de dados - No futuro, isso viria de um endpoint API
    icons: ['🚀', '🎨', '⚡', '🌙', '🍎', '⭐'],
    gridContainer: document.getElementById('game-grid'),
    moveDisplay: document.getElementById('move-count'),
    resetBtn: document.getElementById('reset-btn')
};

let state = {
    flippedCards: [],
    matchedPairs: 0,
    moves: 0,
    isLocked: false
};

// Inicialização
const initGame = () => {
    state.moves = 0;
    state.matchedPairs = 0;
    state.flippedCards = [];
    state.isLocked = false;
    gameConfig.moveDisplay.textContent = state.moves;
    
    // Duplicar e embaralhar
    const deck = [...gameConfig.icons, ...gameConfig.icons]
        .sort(() => Math.random() - 0.5);

    renderBoard(deck);
};

// Renderização do DOM
const renderBoard = (items) => {
    gameConfig.gridContainer.innerHTML = '';
    
    items.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Carta ${index + 1}`);
        card.dataset.value = icon;

        card.innerHTML = `
            <div class="card__inner">
                <div class="card__back">?</div>
                <div class="card__front">${icon}</div>
            </div>
        `;

        card.addEventListener('click', flipCard);
        gameConfig.gridContainer.appendChild(card);
    });
};

function flipCard() {
    if (state.isLocked || this.classList.contains('card--flipped')) return;

    this.classList.add('card--flipped');
    state.flippedCards.push(this);

    if (state.flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    state.isLocked = true;
    state.moves++;
    gameConfig.moveDisplay.textContent = state.moves;

    const [card1, card2] = state.flippedCards;
    const isMatch = card1.dataset.value === card2.dataset.value;

    if (isMatch) {
        state.matchedPairs++;
        resetTurn();
        if (state.matchedPairs === gameConfig.icons.length) {
            setTimeout(() => alert('Parabéns! Você venceu!'), 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('card--flipped');
            card2.classList.remove('card--flipped');
            resetTurn();
        }, 1000);
    }
}

function resetTurn() {
    state.flippedCards = [];
    state.isLocked = false;
}

gameConfig.resetBtn.addEventListener('click', initGame);

// Start
initGame();