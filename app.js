// PokeAPI 基础URL
const API_BASE = 'https://pokeapi.co/api/v2';

// 状态管理
let allPokemon = [];
let displayedPokemon = [];
let currentOffset = 0;
const limit = 20;
let currentType = 'all';
let favorites = [];
let compareList = [];
let isDarkMode = false;

// DOM 元素
let pokemonGrid, loadMoreBtn, searchInput, searchBtn, modal, modalBody, closeBtn;
let favoritesBtn, compareBtn, themeToggle, favoritesSidebar, sidebarOverlay, compareModal, compareBody;

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 初始化DOM元素
    pokemonGrid = document.getElementById('pokemonGrid');
    loadMoreBtn = document.getElementById('loadMoreBtn');
    searchInput = document.getElementById('searchInput');
    searchBtn = document.getElementById('searchBtn');
    modal = document.getElementById('pokemonModal');
    modalBody = document.getElementById('modalBody');
    closeBtn = document.querySelector('.close');
    favoritesBtn = document.getElementById('favoritesBtn');
    compareBtn = document.getElementById('compareBtn');
    themeToggle = document.getElementById('themeToggle');
    favoritesSidebar = document.getElementById('favoritesSidebar');
    sidebarOverlay = document.getElementById('sidebarOverlay');
    compareModal = document.getElementById('compareModal');
    compareBody = document.getElementById('compareBody');
    
    // 加载本地存储
    try {
        favorites = JSON.parse(localStorage.getItem('pokemonFavorites')) || [];
        isDarkMode = localStorage.getItem('darkMode') === 'true';
    } catch (e) {
        console.warn('无法读取本地存储:', e);
    }
    
    setupEventListeners();
    updateFavoriteCount();
    applyTheme();
    fetchPokemon();
});

// 设置事件监听器
function setupEventListeners() {
    // 加载更多按钮
    loadMoreBtn.addEventListener('click', fetchPokemon);
    
    // 搜索功能
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // 属性筛选
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentType = e.target.dataset.type;
            filterPokemon();
        });
    });
    
    // 关闭模态框
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
        if (compareModal && e.target === compareModal) {
            compareModal.style.display = 'none';
        }
    });
    
    // 收藏按钮
    if (favoritesBtn) {
        favoritesBtn.addEventListener('click', openFavoritesSidebar);
    }
    
    // 关闭侧边栏
    if (document.querySelector('.close-sidebar')) {
        document.querySelector('.close-sidebar').addEventListener('click', closeFavoritesSidebar);
    }
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeFavoritesSidebar);
    }
    
    // 对比按钮
    if (compareBtn) {
        compareBtn.addEventListener('click', openCompareModal);
    }
    
    // 关闭对比模态框
    if (compareModal && compareModal.querySelector('.close')) {
        compareModal.querySelector('.close').addEventListener('click', () => {
            compareModal.style.display = 'none';
        });
    }
    
    // 主题切换
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

// 获取宝可梦列表
async function fetchPokemon() {
    try {
        loadMoreBtn.disabled = true;
        loadMoreBtn.textContent = '加载中...';
        
        const response = await fetch(`${API_BASE}/pokemon?limit=${limit}&offset=${currentOffset}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        const pokemonDetails = await Promise.all(
            data.results.map(pokemon => fetchPokemonDetails(pokemon.url))
        );
        
        allPokemon = [...allPokemon, ...pokemonDetails];
        displayedPokemon = [...displayedPokemon, ...pokemonDetails];
        
        if (currentType !== 'all') {
            filterPokemon();
        } else {
            renderPokemon(pokemonDetails, true);
        }
        
        currentOffset += limit;
        loadMoreBtn.disabled = false;
        loadMoreBtn.textContent = '加载更多';
        
        if (!data.next) {
            loadMoreBtn.style.display = 'none';
        }
    } catch (error) {
        console.error('获取宝可梦数据失败:', error);
        pokemonGrid.innerHTML = `
            <div class="loading">
                <p style="color: #ff4757; font-weight: 600;">❌ 加载失败</p>
                <p style="margin-top: 10px;">${error.message}</p>
                <p style="margin-top: 10px; color: #666;">可能的原因:</p>
                <ul style="margin-top: 5px; color: #666; text-align: left; display: inline-block;">
                    <li>网络连接问题</li>
                    <li>API服务暂时不可用</li>
                    <li>浏览器CORS限制</li>
                </ul>
                <button onclick="location.reload()" style="margin-top: 20px; padding: 10px 20px; border: none; border-radius: 10px; background: #667eea; color: white; cursor: pointer;">
                    重新加载
                </button>
            </div>
        `;
    }
}

// 获取宝可梦详细信息
async function fetchPokemonDetails(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${url}`);
        }
        return await response.json();
    } catch (error) {
        console.error('获取详情失败:', url, error);
        throw error;
    }
}

// 渲染宝可梦卡片
function renderPokemon(pokemonList, append = false) {
    if (!append) {
        pokemonGrid.innerHTML = '';
    }
    
    pokemonList.forEach(pokemon => {
        const card = createPokemonCard(pokemon);
        pokemonGrid.appendChild(card);
    });
}

// 创建宝可梦卡片
function createPokemonCard(pokemon) {
    const card = document.createElement('div');
    card.className = 'pokemon-card';
    if (favorites.includes(pokemon.id)) {
        card.classList.add('favorited');
    }
    
    const types = pokemon.types.map(t => t.type.name);
    const typeBadges = types.map(type => 
        `<span class="type-badge type-${type}">${getTypeName(type)}</span>`
    ).join('');
    
    const isFavorited = favorites.includes(pokemon.id);
    const compareIndex = compareList.findIndex(p => p.id === pokemon.id);
    
    const imageUrl = pokemon.sprites.other['official-artwork'].front_default || 
                     pokemon.sprites.front_default || 
                     `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
    
    card.innerHTML = `
        <button class="favorite-btn ${isFavorited ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${pokemon.id})">
            ${isFavorited ? '❤️' : '🤍'}
        </button>
        ${compareIndex !== -1 ? `<div class="compare-badge">${compareIndex + 1}</div>` : ''}
        <div onclick="showPokemonDetail(allPokemon.find(p => p.id === ${pokemon.id}))">
            <div class="pokemon-number">#${String(pokemon.id).padStart(3, '0')}</div>
            <img src="${imageUrl}" 
                 alt="${pokemon.name}"
                 loading="lazy"
                 onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png'">
            <div class="pokemon-name">${pokemon.name}</div>
            <div class="pokemon-types">${typeBadges}</div>
        </div>
    `;
    
    return card;
}

// 显示宝可梦详情
async function showPokemonDetail(pokemon) {
    if (!pokemon) return;
    
    modalBody.innerHTML = '<div class="loading"><div class="spinner"></div><p>加载详情...</p></div>';
    modal.style.display = 'block';
    
    try {
        // 获取物种信息(中文描述)
        const speciesResponse = await fetch(pokemon.species.url);
        const speciesData = await speciesResponse.json();
        
        // 获取中文描述
        const chineseEntry = speciesData.flavor_text_entries.find(
            entry => entry.language.name === 'zh-Hans'
        );
        const description = chineseEntry ? chineseEntry.flavor_text.replace(/\f/g, ' ') : '';
        
        // 获取中文名称
        const chineseName = speciesData.names.find(name => name.language.name === 'zh-Hans');
        
        // 获取进化链
        const evolutionChain = await fetchEvolutionChain(speciesData.evolution_chain.url, pokemon.id);
        
        const isFavorited = favorites.includes(pokemon.id);
        const compareIndex = compareList.findIndex(p => p.id === pokemon.id);
        
        const imageUrl = pokemon.sprites.other['official-artwork'].front_default || 
                         pokemon.sprites.front_default;
        
        modalBody.innerHTML = `
            <div class="pokemon-detail">
                <div class="detail-image">
                    <img src="${imageUrl}" 
                         alt="${pokemon.name}">
                    <div style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                        <button class="favorite-action-btn ${isFavorited ? 'active' : ''}" onclick="toggleFavorite(${pokemon.id}); showPokemonDetail(allPokemon.find(p => p.id === ${pokemon.id}))">
                            ${isFavorited ? '❤️ 已收藏' : '🤍 收藏'}
                        </button>
                        <button class="compare-action-btn ${compareIndex !== -1 ? 'selected' : ''}" onclick="toggleCompare(${pokemon.id})">
                            ${compareIndex !== -1 ? `⚔️ 对比中 #${compareIndex + 1}` : '⚔️ 加入对比'}
                        </button>
                    </div>
                </div>
                <div class="detail-info">
                    <h2>${chineseName ? chineseName.name : pokemon.name}</h2>
                    <div class="detail-number">#${String(pokemon.id).padStart(3, '0')}</div>
                    <div class="pokemon-types">
                        ${pokemon.types.map(t => 
                            `<span class="type-badge type-${t.type.name}">${getTypeName(t.type.name)}</span>`
                        ).join('')}
                    </div>
                    ${description ? `<p style="margin-top: 20px; line-height: 1.6; color: #666;">${description}</p>` : ''}
                    <div class="stats">
                        <h3 style="margin-bottom: 20px; color: #333;">基础属性</h3>
                        ${pokemon.stats.map(stat => `
                            <div class="stat-row">
                                <span class="stat-name">${getStatName(stat.stat.name)}</span>
                                <div class="stat-bar">
                                    <div class="stat-fill" style="width: ${(stat.base_stat / 255) * 100}%; background: ${getStatColor(stat.stat.name)}"></div>
                                </div>
                                <span class="stat-value">${stat.base_stat}</span>
                            </div>
                        `).join('')}
                        <div class="stat-row" style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #e0e0e0;">
                            <span class="stat-name" style="font-weight: 700;">总计</span>
                            <div class="stat-bar">
                                <div class="stat-fill" style="width: ${(pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0) / 1530) * 100}%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)"></div>
                            </div>
                            <span class="stat-value" style="font-weight: 700; color: #667eea;">${pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0)}</span>
                        </div>
                    </div>
                </div>
            </div>
            ${evolutionChain ? `
                <div class="evolution-chain">
                    <h3 style="width: 100%; text-align: center; margin-bottom: 10px;">进化链</h3>
                    ${evolutionChain.map((evo, index) => `
                        <div class="evolution-item" onclick="loadAndShowPokemon(${evo.id})">
                            <img src="${evo.image}" alt="${evo.name}">
                            <div style="font-weight: 600;">${evo.name}</div>
                            <div style="color: #999; font-size: 12px;">#${String(evo.id).padStart(3, '0')}</div>
                        </div>
                        ${index < evolutionChain.length - 1 ? '<div class="evolution-arrow">→</div>' : ''}
                    `).join('')}
                </div>
            ` : ''}
        `;
    } catch (error) {
        console.error('加载详情失败:', error);
        modalBody.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <p style="color: #ff4757; font-weight: 600;">❌ 加载详情失败</p>
                <p style="margin-top: 10px; color: #666;">${error.message}</p>
                <button onclick="modal.style.display = 'none'" style="margin-top: 20px; padding: 10px 20px; border: none; border-radius: 10px; background: #667eea; color: white; cursor: pointer;">
                    关闭
                </button>
            </div>
        `;
    }
}

// 搜索功能
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (!query) {
        filterPokemon();
        return;
    }
    
    const filtered = allPokemon.filter(pokemon => 
        pokemon.name.toLowerCase().includes(query) ||
        String(pokemon.id).includes(query)
    );
    
    pokemonGrid.innerHTML = '';
    if (filtered.length === 0) {
        pokemonGrid.innerHTML = '<p class="loading">没有找到匹配的宝可梦</p>';
    } else {
        renderPokemon(filtered);
    }
}

// 属性筛选
function filterPokemon() {
    let filtered = allPokemon;
    
    if (currentType !== 'all') {
        filtered = allPokemon.filter(pokemon => 
            pokemon.types.some(t => t.type.name === currentType)
        );
    }
    
    pokemonGrid.innerHTML = '';
    if (filtered.length === 0) {
        pokemonGrid.innerHTML = '<p class="loading">没有找到该属性的宝可梦</p>';
    } else {
        renderPokemon(filtered);
    }
}

// 工具函数: 获取属性中文名
function getTypeName(type) {
    const typeNames = {
        'fire': '火',
        'water': '水',
        'grass': '草',
        'electric': '电',
        'psychic': '超能',
        'ice': '冰',
        'dragon': '龙',
        'dark': '恶',
        'fairy': '妖精',
        'normal': '一般',
        'fighting': '格斗',
        'flying': '飞行',
        'poison': '毒',
        'ground': '地面',
        'rock': '岩石',
        'bug': '虫',
        'ghost': '幽灵',
        'steel': '钢'
    };
    return typeNames[type] || type;
}

// 工具函数: 获取属性名称
function getStatName(statName) {
    const statNames = {
        'hp': '生命值',
        'attack': '攻击',
        'defense': '防御',
        'special-attack': '特攻',
        'special-defense': '特防',
        'speed': '速度'
    };
    return statNames[statName] || statName;
}

// 工具函数: 获取属性颜色
function getStatColor(statName) {
    const colors = {
        'hp': '#ff5959',
        'attack': '#f5ac78',
        'defense': '#fae078',
        'special-attack': '#9db7f5',
        'special-defense': '#a7db8d',
        'speed': '#fa92b2'
    };
    return colors[statName] || '#667eea';
}

// ===== 收藏功能 =====

// 切换收藏状态
function toggleFavorite(pokemonId) {
    const index = favorites.indexOf(pokemonId);
    if (index !== -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(pokemonId);
    }
    try {
        localStorage.setItem('pokemonFavorites', JSON.stringify(favorites));
    } catch (e) {
        console.warn('无法保存到本地存储:', e);
    }
    updateFavoriteCount();
    renderPokemon(allPokemon);
}

// 更新收藏计数
function updateFavoriteCount() {
    const badge = document.getElementById('favoriteCount');
    if (badge) {
        badge.textContent = favorites.length;
    }
}

// 打开收藏夹侧边栏
function openFavoritesSidebar() {
    renderFavorites();
    favoritesSidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
}

// 关闭收藏夹侧边栏
function closeFavoritesSidebar() {
    favoritesSidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
}

// 渲染收藏列表
function renderFavorites() {
    const favoritesList = document.getElementById('favoritesList');
    
    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">还没有收藏任何宝可梦</p>';
        return;
    }
    
    const favoritePokemon = favorites.map(id => allPokemon.find(p => p.id === id)).filter(p => p);
    
    favoritesList.innerHTML = favoritePokemon.map(pokemon => {
        const imageUrl = pokemon.sprites.other['official-artwork'].front_default || 
                         pokemon.sprites.front_default;
        return `
            <div class="favorite-item" onclick="showPokemonDetail(allPokemon.find(p => p.id === ${pokemon.id})); closeFavoritesSidebar();">
                <img src="${imageUrl}" alt="${pokemon.name}">
                <div class="favorite-item-info">
                    <h3>${pokemon.name}</h3>
                    <p>#${String(pokemon.id).padStart(3, '0')}</p>
                </div>
                <button class="remove-favorite" onclick="event.stopPropagation(); toggleFavorite(${pokemon.id}); renderFavorites();">✕</button>
            </div>
        `;
    }).join('');
}

// ===== 对比功能 =====

// 切换对比列表
function toggleCompare(pokemonId) {
    const index = compareList.findIndex(p => p.id === pokemonId);
    
    if (index !== -1) {
        compareList.splice(index, 1);
    } else if (compareList.length < 2) {
        const pokemon = allPokemon.find(p => p.id === pokemonId);
        compareList.push(pokemon);
    } else {
        alert('最多只能对比两只宝可梦!');
        return;
    }
    
    renderPokemon(allPokemon);
    
    if (compareList.length === 2) {
        openCompareModal();
    }
}

// 打开对比模态框
function openCompareModal() {
    if (compareList.length < 2) {
        alert('请先选择两只宝可梦进行对比!');
        return;
    }
    
    renderCompareView();
    compareModal.style.display = 'block';
}

// 渲染对比视图
function renderCompareView() {
    const [pokemon1, pokemon2] = compareList;
    
    const total1 = pokemon1.stats.reduce((sum, s) => sum + s.base_stat, 0);
    const total2 = pokemon2.stats.reduce((sum, s) => sum + s.base_stat, 0);
    
    compareBody.innerHTML = `
        <h2 style="text-align: center; margin-bottom: 30px;">宝可梦属性对比</h2>
        <div class="compare-container">
            ${[pokemon1, pokemon2].map((pokemon, index) => {
                const imageUrl = pokemon.sprites.other['official-artwork'].front_default || 
                                 pokemon.sprites.front_default;
                const total = pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0);
                const isWinner = (index === 0 && total1 > total2) || (index === 1 && total2 > total1);
                
                return `
                    <div class="compare-card">
                        <img src="${imageUrl}" alt="${pokemon.name}">
                        <h3 style="text-transform: capitalize; margin-bottom: 10px;">${pokemon.name}</h3>
                        <div class="pokemon-types" style="justify-content: center;">
                            ${pokemon.types.map(t => 
                                `<span class="type-badge type-${t.type.name}">${getTypeName(t.type.name)}</span>`
                            ).join('')}
                        </div>
                        <div class="compare-stats">
                            ${pokemon.stats.map(stat => `
                                <div class="stat-row">
                                    <span class="stat-name">${getStatName(stat.stat.name)}</span>
                                    <div class="stat-bar">
                                        <div class="stat-fill" style="width: ${(stat.base_stat / 255) * 100}%; background: ${getStatColor(stat.stat.name)}"></div>
                                    </div>
                                    <span class="stat-value">${stat.base_stat}</span>
                                </div>
                            `).join('')}
                            <div class="stat-row" style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #e0e0e0;">
                                <span class="stat-name" style="font-weight: 700;">总计</span>
                                <div class="stat-bar">
                                    <div class="stat-fill" style="width: ${(total / 1530) * 100}%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)"></div>
                                </div>
                                <span class="stat-value" style="font-weight: 700; color: #667eea;">${total}</span>
                            </div>
                        </div>
                        ${isWinner ? '<div class="compare-winner">🏆 属性更强</div>' : ''}
                    </div>
                `;
            }).join('')}
        </div>
        <div style="text-align: center; margin-top: 30px;">
            <button class="load-more-btn" onclick="compareList = []; compareModal.style.display = 'none'; renderPokemon(allPokemon);">清除对比</button>
        </div>
    `;
}

// ===== 进化链功能 =====

// 获取进化链
async function fetchEvolutionChain(url, currentPokemonId) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        const chain = [];
        let current = data.chain;
        
        while (current) {
            const speciesName = current.species.name;
            const pokemonId = current.species.url.match(/\/pokemon-species\/(\d+)\//)[1];
            
            // 尝试从已加载的宝可梦中获取图片
            const pokemon = allPokemon.find(p => p.id === parseInt(pokemonId));
            
            chain.push({
                id: parseInt(pokemonId),
                name: speciesName,
                image: pokemon ? 
                    (pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default) :
                    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`
            });
            
            current = current.evolves_to[0];
        }
        
        return chain.length > 1 ? chain : null;
    } catch (error) {
        console.error('获取进化链失败:', error);
        return null;
    }
}

// 加载并显示指定ID的宝可梦
async function loadAndShowPokemon(pokemonId) {
    const pokemon = allPokemon.find(p => p.id === pokemonId);
    if (pokemon) {
        showPokemonDetail(pokemon);
    } else {
        try {
            const response = await fetch(`${API_BASE}/pokemon/${pokemonId}`);
            const data = await response.json();
            allPokemon.push(data);
            showPokemonDetail(data);
        } catch (error) {
            console.error('加载宝可梦失败:', error);
        }
    }
}

// ===== 主题切换功能 =====

// 切换主题
function toggleTheme() {
    isDarkMode = !isDarkMode;
    try {
        localStorage.setItem('darkMode', isDarkMode);
    } catch (e) {
        console.warn('无法保存主题设置:', e);
    }
    applyTheme();
}

// 应用主题
function applyTheme() {
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        if (themeIcon) themeIcon.textContent = '☀️';
        if (themeText) themeText.textContent = '日间';
    } else {
        document.body.classList.remove('dark-mode');
        if (themeIcon) themeIcon.textContent = '🌙';
        if (themeText) themeText.textContent = '夜间';
    }
}
