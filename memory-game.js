// 游戏配置
const DIFFICULTY_CONFIG = {
    easy: { pairs: 4, cols: 4 },
    medium: { pairs: 6, cols: 4 },
    hard: { pairs: 8, cols: 4 },
    expert: { pairs: 10, cols: 5 }
};

// 游戏状态
let gameState = {
    cards: [],
    flippedCards: [],
    matchedPairs: 0,
    moves: 0,
    timer: null,
    seconds: 0,
    isPlaying: false,
    difficulty: null,
    pokemonPool: []
};

// DOM 元素
const gameBoard = document.getElementById('gameBoard');
const difficultySelector = document.getElementById('difficultySelector');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const matchesDisplay = document.getElementById('matches');
const totalPairsDisplay = document.getElementById('totalPairs');
const restartBtn = document.getElementById('restartBtn');
const changeDifficultyBtn = document.getElementById('changeDifficultyBtn');
const victoryModal = document.getElementById('victoryModal');
const finalMovesDisplay = document.getElementById('finalMoves');
const finalTimeDisplay = document.getElementById('finalTime');
const ratingDisplay = document.getElementById('rating');
const playAgainBtn = document.getElementById('playAgainBtn');
const backToMenuBtn = document.getElementById('backToMenuBtn');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    fetchPokemonPool();
});

// 设置事件监听器
function setupEventListeners() {
    // 难度选择按钮
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const difficulty = btn.dataset.difficulty;
            startGame(difficulty);
        });
    });
    
    // 控制按钮
    restartBtn.addEventListener('click', () => {
        if (gameState.difficulty) {
            startGame(gameState.difficulty);
        }
    });
    
    changeDifficultyBtn.addEventListener('click', () => {
        resetGame();
        difficultySelector.classList.remove('hidden');
    });
    
    // 胜利模态框按钮
    playAgainBtn.addEventListener('click', () => {
        victoryModal.style.display = 'none';
        startGame(gameState.difficulty);
    });
    
    backToMenuBtn.addEventListener('click', () => {
        victoryModal.style.display = 'none';
        resetGame();
        difficultySelector.classList.remove('hidden');
    });
}

// 获取宝可梦池
async function fetchPokemonPool() {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
        const data = await response.json();
        
        const pokemonDetails = await Promise.all(
            data.results.slice(0, 50).map(pokemon => 
                fetch(pokemon.url).then(res => res.json())
            )
        );
        
        gameState.pokemonPool = pokemonDetails;
        console.log(`已加载 ${pokemonDetails.length} 只宝可梦`);
    } catch (error) {
        console.error('加载宝可梦失败:', error);
        // 使用备用数据
        gameState.pokemonPool = generateBackupPokemon();
    }
}

// 生成备用宝可梦数据
function generateBackupPokemon() {
    const backupPokemon = [];
    for (let i = 1; i <= 50; i++) {
        backupPokemon.push({
            id: i,
            name: `Pokemon ${i}`,
            sprites: {
                other: {
                    'official-artwork': {
                        front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${i}.png`
                    }
                },
                front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
            }
        });
    }
    return backupPokemon;
}

// 开始游戏
function startGame(difficulty) {
    const config = DIFFICULTY_CONFIG[difficulty];
    
    gameState = {
        ...gameState,
        cards: [],
        flippedCards: [],
        matchedPairs: 0,
        moves: 0,
        seconds: 0,
        isPlaying: true,
        difficulty: difficulty
    };
    
    // 隐藏难度选择器
    difficultySelector.classList.add('hidden');
    
    // 更新显示
    movesDisplay.textContent = '0';
    matchesDisplay.textContent = '0';
    totalPairsDisplay.textContent = config.pairs;
    timerDisplay.textContent = '00:00';
    
    // 清除之前的计时器
    if (gameState.timer) {
        clearInterval(gameState.timer);
    }
    
    // 创建卡片
    createCards(config);
    
    // 启动计时器
    gameState.timer = setInterval(updateTimer, 1000);
}

// 创建卡片
function createCards(config) {
    gameBoard.innerHTML = '';
    
    // 随机选择宝可梦
    const shuffledPokemon = [...gameState.pokemonPool].sort(() => Math.random() - 0.5);
    const selectedPokemon = shuffledPokemon.slice(0, config.pairs);
    
    // 创建配对卡片
    const cardPairs = [...selectedPokemon, ...selectedPokemon];
    const shuffledCards = cardPairs.sort(() => Math.random() - 0.5);
    
    // 设置网格列数
    gameBoard.style.gridTemplateColumns = `repeat(${config.cols}, 120px)`;
    
    // 创建卡片元素
    shuffledCards.forEach((pokemon, index) => {
        const card = createCardElement(pokemon, index);
        gameBoard.appendChild(card);
        gameState.cards.push({
            element: card,
            pokemon: pokemon,
            index: index,
            isFlipped: false,
            isMatched: false
        });
    });
}

// 创建卡片元素
function createCardElement(pokemon, index) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.index = index;
    
    const imageUrl = pokemon.sprites.other['official-artwork'].front_default || 
                     pokemon.sprites.front_default;
    
    card.innerHTML = `
        <div class="card-inner">
            <div class="card-front">?</div>
            <div class="card-back">
                <img src="${imageUrl}" alt="${pokemon.name}" loading="lazy">
                <div class="pokemon-name">${pokemon.name}</div>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => flipCard(index));
    
    return card;
}

// 翻转卡片
function flipCard(index) {
    const card = gameState.cards[index];
    
    // 检查是否可以翻转
    if (!gameState.isPlaying || 
        card.isFlipped || 
        card.isMatched || 
        gameState.flippedCards.length >= 2) {
        return;
    }
    
    // 翻转卡片
    card.isFlipped = true;
    card.element.classList.add('flipped');
    gameState.flippedCards.push(card);
    
    // 检查是否翻了两张
    if (gameState.flippedCards.length === 2) {
        gameState.moves++;
        movesDisplay.textContent = gameState.moves;
        
        checkMatch();
    }
}

// 检查匹配
function checkMatch() {
    const [card1, card2] = gameState.flippedCards;
    
    if (card1.pokemon.id === card2.pokemon.id) {
        // 匹配成功
        card1.isMatched = true;
        card2.isMatched = true;
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');
        
        gameState.matchedPairs++;
        matchesDisplay.textContent = gameState.matchedPairs;
        
        gameState.flippedCards = [];
        
        // 检查是否获胜
        if (gameState.matchedPairs === gameState.cards.length / 2) {
            setTimeout(showVictory, 500);
        }
    } else {
        // 匹配失败
        card1.element.classList.add('wrong');
        card2.element.classList.add('wrong');
        
        setTimeout(() => {
            card1.isFlipped = false;
            card2.isFlipped = false;
            card1.element.classList.remove('flipped', 'wrong');
            card2.element.classList.remove('flipped', 'wrong');
            gameState.flippedCards = [];
        }, 1000);
    }
}

// 更新计时器
function updateTimer() {
    gameState.seconds++;
    const minutes = Math.floor(gameState.seconds / 60);
    const seconds = gameState.seconds % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// 显示胜利界面
function showVictory() {
    gameState.isPlaying = false;
    clearInterval(gameState.timer);
    
    finalMovesDisplay.textContent = gameState.moves;
    finalTimeDisplay.textContent = timerDisplay.textContent;
    
    // 计算评分
    const config = DIFFICULTY_CONFIG[gameState.difficulty];
    const perfectMoves = config.pairs;
    const rating = calculateRating(gameState.moves, perfectMoves);
    ratingDisplay.textContent = rating;
    
    victoryModal.style.display = 'block';
}

// 计算评分
function calculateRating(moves, perfectMoves) {
    const ratio = moves / perfectMoves;
    
    if (ratio <= 1.5) return '⭐⭐⭐';
    if (ratio <= 2) return '⭐⭐';
    return '⭐';
}

// 重置游戏
function resetGame() {
    if (gameState.timer) {
        clearInterval(gameState.timer);
    }
    
    gameState = {
        cards: [],
        flippedCards: [],
        matchedPairs: 0,
        moves: 0,
        timer: null,
        seconds: 0,
        isPlaying: false,
        difficulty: null,
        pokemonPool: gameState.pokemonPool
    };
    
    gameBoard.innerHTML = '';
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    matchesDisplay.textContent = '0';
    totalPairsDisplay.textContent = '0';
}
