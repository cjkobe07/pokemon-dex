// PokeAPI 基础URL
const API_BASE = 'https://pokeapi.co/api/v2';

// 宝可梦中文名称映射表
const POKEMON_CHINESE_NAMES = {
    1: '妙蛙种子', 2: '妙蛙草', 3: '妙蛙花', 4: '小火龙', 5: '火恐龙', 6: '喷火龙',
    7: '杰尼龟', 8: '卡咪龟', 9: '水箭龟', 10: '绿毛虫', 11: '铁甲蛹', 12: '巴大蝶',
    13: '独角虫', 14: '铁壳蛹', 15: '大针蜂', 16: '波波', 17: '比比鸟', 18: '大比鸟',
    19: '小拉达', 20: '拉达', 21: '烈雀', 22: '大嘴雀', 23: '阿柏蛇', 24: '阿柏怪',
    25: '皮卡丘', 26: '雷丘', 27: '穿山鼠', 28: '穿山王', 29: '尼多兰', 30: '尼多娜',
    31: '尼多后', 32: '尼多朗', 33: '尼多力诺', 34: '尼多王', 35: '皮皮', 36: '皮可西',
    37: '六尾', 38: '九尾', 39: '胖丁', 40: '胖可丁', 41: '超音蝠', 42: '大嘴蝠',
    43: '走路草', 44: '臭臭花', 45: '霸王花', 46: '派拉斯', 47: '派拉斯特', 48: '毛球',
    49: '摩鲁蛾', 50: '地鼠', 51: '三地鼠', 52: '喵喵', 53: '猫老大', 54: '可达鸭',
    55: '哥达鸭', 56: '猴怪', 57: '火暴猴', 58: '卡蒂狗', 59: '风速狗', 60: '蚊香蝌蚪',
    61: '蚊香君', 62: '蚊香泳士', 63: '凯西', 64: '勇基拉', 65: '胡地', 66: '腕力',
    67: '豪力', 68: '怪力', 69: '喇叭芽', 70: '口呆花', 71: '大食花', 72: '玛瑙水母',
    73: '毒刺水母', 74: '小拳石', 75: '隆隆石', 76: '隆隆岩', 77: '小火马', 78: '烈焰马',
    79: '呆呆兽', 80: '呆呆王', 81: '小磁怪', 82: '三合一磁怪', 83: '大葱鸭', 84: '嘟嘟',
    85: '嘟嘟利', 86: '小海狮', 87: '白海狮', 88: '臭泥', 89: '臭臭泥', 90: '大舌贝',
    91: '刺甲贝', 92: '鬼斯', 93: '鬼斯通', 94: '耿鬼', 95: '大岩蛇', 96: '催眠貘',
    97: '引梦貘人', 98: '大钳蟹', 99: '巨钳蟹', 100: '霹雳电球', 101: '顽皮雷弹',
    102: '蛋蛋', 103: '椰蛋树', 104: '卡拉卡拉', 105: '嘎啦嘎啦', 106: '沙瓦郎', 107: '艾比郎',
    108: '大舌头', 109: '瓦斯弹', 110: '双弹瓦斯', 111: '独角犀牛', 112: '钻角犀兽', 113: '吉利蛋',
    114: '蔓藤怪', 115: '袋兽', 116: '墨海马', 117: '海刺龙', 118: '角金鱼', 119: '金鱼王',
    120: '海星星', 121: '宝石海星', 122: '魔墙人偶', 123: '飞天螳螂', 124: '迷唇姐', 125: '电击兽',
    126: '鸭嘴火兽', 127: '凯罗斯', 128: '肯泰罗', 129: '鲤鱼王', 130: '暴鲤龙', 131: '拉普拉斯',
    132: '百变怪', 133: '伊布', 134: '水伊布', 135: '雷伊布', 136: '火伊布', 137: '多边兽',
    138: '菊石兽', 139: '多刺菊石兽', 140: '太古羽虫', 141: '太古盔甲', 142: '化石翼龙',
    143: '卡比兽', 144: '急冻鸟', 145: '闪电鸟', 146: '火焰鸟', 147: '迷你龙', 148: '哈克龙',
    149: '快龙', 150: '超梦', 151: '梦幻',
    // 第二世代
    152: '菊草叶', 153: '月桂叶', 154: '大竺葵', 155: '火球鼠', 156: '火岩鼠', 157: '火暴兽',
    158: '小锯鳄', 159: '蓝鳄', 160: '大力鳄', 161: '尾立', 162: '大尾立', 163: '咕咕',
    164: '猫头夜鹰', 165: '芭瓢虫', 166: '安瓢虫', 167: '圆丝蛛', 168: '阿利多斯',
    169: '叉字蝠', 170: '灯泡咕嘟', 171: '电灯怪', 172: '皮丘', 173: '皮宝宝', 174: '宝宝丁',
    175: '波克比', 176: '波克基古', 177: '天然雀', 178: '天然鸟', 179: '咩利羊', 180: '绵绵',
    181: '电龙', 182: '美丽花', 183: '玛力露', 184: '玛力露丽', 185: '树才怪', 186: '蚊香蛙皇',
    187: '毽子草', 188: '毽子花', 189: '毽子绵', 190: '长尾怪手', 191: '向日种子',
    192: '向日花怪', 193: '蜻蜻蜓', 194: '乌波', 195: '沼王', 196: '太阳伊布', 197: '月亮伊布',
    198: '黑暗鸦', 199: '河马王', 200: '梦妖', 201: '未知图腾', 202: '果然翁', 203: '麒麟奇',
    204: '榛果球', 205: '佛烈托斯', 206: '土龙弟弟', 207: '天蝎', 208: '大钢蛇', 209: '布鲁',
    210: '布鲁皇', 211: '千针鱼', 212: '巨钳螳螂', 213: '壶壶', 214: '赫拉克罗斯', 215: '狃拉',
    216: '熊宝宝', 217: '圈圈熊', 218: '熔岩虫', 219: '熔岩蜗牛', 220: '小山猪', 221: '长毛猪',
    222: '太阳珊瑚', 223: '铁炮鱼', 224: '章鱼桶', 225: '信使鸟', 226: '巨翅飞鱼',
    227: '盔甲鸟', 228: '戴鲁比', 229: '黑鲁加', 230: '刺龙王', 231: '小小象', 232: '顿甲',
    233: '多边兽Ⅱ', 234: '惊角鹿', 235: '图图犬', 236: '巴尔郎', 237: '柯波朗',
    238: '迷唇娃', 239: '电击怪', 240: '鸭嘴宝宝', 241: '大奶罐', 242: '幸福蛋',
    243: '雷公', 244: '炎帝', 245: '水君', 246: '由基拉', 247: '沙基拉', 248: '班基拉斯',
    249: '洛奇亚', 250: '凤王', 251: '时拉比',
    // 第三世代
    252: '木守宫', 253: '森林蜥蜴', 254: '蜥蜴王', 255: '火稚鸡', 256: '力壮鸡', 257: '火焰鸡',
    258: '水跃鱼', 259: '沼跃鱼', 260: '巨沼怪', 261: '土狼犬', 262: '大狼犬',
    263: '蛇纹熊', 264: '直冲熊', 265: '刺尾虫', 266: '甲壳茧', 267: '狩猎凤蝶',
    268: '盾甲茧', 269: '毒粉蛾', 270: '莲叶童子', 271: '莲帽小童', 272: '乐天河童',
    273: '橡实果', 274: '长鼻叶', 275: '狡猾天狗', 276: '傲骨燕', 277: '大王燕',
    278: '长翅鸥', 279: '大嘴鸥', 280: '拉鲁拉丝', 281: '奇鲁莉安', 282: '沙奈朵',
    283: '溜溜糖球', 284: '雨翅蛾', 285: '蘑蘑菇', 286: '斗笠菇', 287: '懒人獭',
    288: '过动猿', 289: '请假王', 290: '土居忍士', 291: '铁面忍者', 292: '脱壳忍者',
    293: '咕妞妞', 294: '吼爆弹', 295: '爆音怪', 296: '幕下力士', 297: '铁掌力士',
    298: '露力丽', 299: '朝北鼻', 300: '向尾喵', 301: '优雅猫', 302: '勾魂眼',
    303: '大嘴娃', 304: '可可多拉', 305: '可多拉', 306: '波士可多拉', 307: '玛沙那',
    308: '恰雷姆', 309: '落雷兽', 310: '雷电兽', 311: '正电拍拍', 312: '负电拍拍',
    313: '电萤虫', 314: '甜甜萤', 315: '毒蔷薇', 316: '溶食兽', 317: '吞食兽',
    318: '利牙鱼', 319: '巨牙鲨', 320: '吼吼鲸', 321: '吼鲸王', 322: '呆火驼',
    323: '喷火驼', 324: '煤炭龟', 325: '跳跳猪', 326: '噗噗猪', 327: '晃晃斑',
    328: '超音波幼虫', 329: '沙漠蜻蜓', 330: '沙漠蜻蜓', 331: '刺球仙人掌', 332: '梦歌仙人掌',
    333: '青绵鸟', 334: '七夕青鸟', 335: '猫鼬斩', 336: '饭匙蛇', 337: '月石',
    338: '太阳岩', 339: '泥泥鳅', 340: '鲶鱼王', 341: '龙虾小兵', 342: '铁螯龙虾',
    343: '天秤偶', 344: '念力土偶', 345: '触手百合', 346: '摇篮百合', 347: '太古羽虫',
    348: '太古盔甲', 349: '丑丑鱼', 350: '美纳斯', 351: '飘浮泡泡', 352: '变隐龙',
    353: '怨影娃娃', 354: '诅咒娃娃', 355: '夜巡灵', 356: '彷徨夜灵', 357: '热带龙',
    358: '风铃铃', 359: '阿勃梭鲁', 360: '小果然', 361: '雪童子', 362: '冰鬼护',
    363: '海豹球', 364: '海魔狮', 365: '帝牙海狮', 366: '古空棘鱼', 367: '猎斑鱼',
    368: '樱花鱼', 369: '古空棘鱼', 370: '爱心鱼', 371: '宝贝龙', 372: '甲壳龙',
    373: '暴飞龙', 374: '铁哑铃', 375: '金属怪', 376: '巨金怪', 377: '雷吉洛克',
    378: '雷吉艾斯', 379: '雷吉斯奇鲁', 380: '拉帝亚斯', 381: '拉帝欧斯', 382: '盖欧卡',
    383: '固拉多', 384: '烈空坐', 385: '基拉祈', 386: '代欧奇希斯'
};

// 状态管理
let allPokemon = [];
let displayedPokemon = [];
let currentOffset = 0;
const limit = 100; // 默认加载100个
let currentType = 'all';
let favorites = [];
let compareList = [];
let isDarkMode = false;
let isLoading = false;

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
    
    // 滚动到底部自动加载更多
    window.addEventListener('scroll', () => {
        if (isLoading) return;
        
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight;
        const clientHeight = document.documentElement.clientHeight;
        
        // 距离底部200px时触发加载
        if (scrollTop + clientHeight >= scrollHeight - 200) {
            const loadMoreBtn = document.getElementById('loadMoreBtn');
            if (loadMoreBtn && loadMoreBtn.style.display !== 'none') {
                fetchPokemon();
            }
        }
    });
    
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
    if (isLoading) return; // 防止重复加载
    isLoading = true;
    
    try {
        // 首次加载显示更好的加载提示
        if (currentOffset === 0) {
            pokemonGrid.innerHTML = `
                <div class="loading">
                    <div class="spinner"></div>
                    <p style="margin-top: 20px; font-size: 18px; font-weight: 600;">正在连接PokéAPI...</p>
                    <p style="margin-top: 10px; color: #999; font-size: 14px;">首次加载 ${limit} 只宝可梦</p>
                </div>
            `;
        } else {
            // 加载更多时显示底部加载提示
            loadMoreBtn.disabled = true;
            loadMoreBtn.textContent = '⏳ 加载中...';
        }
        
        // 设置超时
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000);
        
        const response = await fetch(`${API_BASE}/pokemon?limit=${limit}&offset=${currentOffset}`, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // 显示加载进度
        if (currentOffset === 0) {
            pokemonGrid.innerHTML = `
                <div class="loading">
                    <div class="spinner"></div>
                    <p style="margin-top: 20px; font-size: 18px; font-weight: 600;">正在加载 ${data.results.length} 只宝可梦...</p>
                    <p style="margin-top: 10px; color: #999; font-size: 14px;">获取详细数据中</p>
                </div>
            `;
        }
        
        // 批量获取详情（并行请求优化速度）
        const pokemonDetails = [];
        const batchSize = 20; // 每批并行请求数量
        
        for (let i = 0; i < data.results.length; i += batchSize) {
            const batch = data.results.slice(i, i + batchSize);
            const batchResults = await Promise.all(
                batch.map(item => fetchPokemonDetails(item.url).catch(err => {
                    console.warn(`加载失败: ${item.name}`, err);
                    return null;
                }))
            );
            
            pokemonDetails.push(...batchResults.filter(p => p !== null));
            
            // 更新进度
            const loaded = Math.min(i + batchSize, data.results.length);
            if (currentOffset === 0) {
                pokemonGrid.innerHTML = `
                    <div class="loading">
                        <div class="spinner"></div>
                        <p style="margin-top: 20px; font-size: 18px; font-weight: 600;">已加载 ${loaded}/${data.results.length} 只</p>
                        <div style="margin-top: 15px; width: 200px; height: 6px; background: #e0e0e0; border-radius: 3px; overflow: hidden;">
                            <div style="width: ${(loaded / data.results.length) * 100}%; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); transition: width 0.3s;"></div>
                        </div>
                    </div>
                `;
            }
        }
        
        allPokemon = [...allPokemon, ...pokemonDetails];
        displayedPokemon = [...displayedPokemon, ...pokemonDetails];
        
        if (currentType !== 'all') {
            filterPokemon();
        } else {
            renderPokemon(pokemonDetails, true);
        }
        
        currentOffset += limit;
        isLoading = false;
        
        // 更新加载更多按钮
        if (!data.next) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.disabled = false;
            loadMoreBtn.textContent = '📦 加载更多';
        }
        
        // 加载完成后隐藏加载动画
        const loadingEl = document.querySelector('.loading');
        if (loadingEl && currentOffset === limit) {
            // 首次加载完成，短暂延迟后移除加载提示
            setTimeout(() => {
                const stillLoading = document.querySelector('.loading');
                if (stillLoading) stillLoading.remove();
            }, 300);
        }
        
        console.log(`✅ 成功加载 ${pokemonDetails.length} 只宝可梦，总计 ${allPokemon.length} 只`);
        
    } catch (error) {
        console.error('获取宝可梦数据失败:', error);
        isLoading = false;
        
        let errorMessage = '加载失败';
        let errorDetails = error.message;
        let showRetry = true;
        
        if (error.name === 'AbortError') {
            errorMessage = '请求超时';
            errorDetails = 'API响应时间过长,请检查网络连接';
        } else if (error.message.includes('Failed to fetch')) {
            errorMessage = '网络连接失败';
            errorDetails = '无法连接到PokéAPI,请检查网络';
        }
        
        pokemonGrid.innerHTML = `
            <div class="loading">
                <p style="color: #ff4757; font-weight: 600; font-size: 20px;">❌ ${errorMessage}</p>
                <p style="margin-top: 15px; color: #666;">${errorDetails}</p>
                <p style="margin-top: 20px; color: #999; font-size: 14px;">可能的原因:</p>
                <ul style="margin-top: 10px; color: #666; text-align: left; display: inline-block; font-size: 14px;">
                    <li>网络连接不稳定</li>
                    <li>PokéAPI服务暂时繁忙</li>
                    <li>浏览器防火墙限制</li>
                </ul>
                ${showRetry ? `
                    <div style="margin-top: 25px; display: flex; gap: 10px; justify-content: center;">
                        <button onclick="fetchPokemon()" style="padding: 12px 25px; border: none; border-radius: 10px; background: #667eea; color: white; cursor: pointer; font-weight: 600;">
                            🔄 重试
                        </button>
                        <button onclick="loadOfflineData()" style="padding: 12px 25px; border: 2px solid #667eea; border-radius: 10px; background: white; color: #667eea; cursor: pointer; font-weight: 600;">
                            📱 离线演示
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
        
        loadMoreBtn.disabled = false;
        loadMoreBtn.textContent = '🔄 重试';
    }
}

// 离线演示数据
function loadOfflineData() {
    const offlinePokemon = [
        { id: 1, name: 'bulbasaur', sprites: { other: { 'official-artwork': { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png' } }, front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png' }, types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }], stats: [{ base_stat: 45, stat: { name: 'hp' } }, { base_stat: 49, stat: { name: 'attack' } }, { base_stat: 49, stat: { name: 'defense' } }, { base_stat: 65, stat: { name: 'special-attack' } }, { base_stat: 65, stat: { name: 'special-defense' } }, { base_stat: 45, stat: { name: 'speed' } }], species: { url: '' } },
        { id: 4, name: 'charmander', sprites: { other: { 'official-artwork': { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png' } }, front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png' }, types: [{ type: { name: 'fire' } }], stats: [{ base_stat: 39, stat: { name: 'hp' } }, { base_stat: 52, stat: { name: 'attack' } }, { base_stat: 43, stat: { name: 'defense' } }, { base_stat: 60, stat: { name: 'special-attack' } }, { base_stat: 50, stat: { name: 'special-defense' } }, { base_stat: 65, stat: { name: 'speed' } }], species: { url: '' } },
        { id: 7, name: 'squirtle', sprites: { other: { 'official-artwork': { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png' } }, front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png' }, types: [{ type: { name: 'water' } }], stats: [{ base_stat: 44, stat: { name: 'hp' } }, { base_stat: 48, stat: { name: 'attack' } }, { base_stat: 65, stat: { name: 'defense' } }, { base_stat: 50, stat: { name: 'special-attack' } }, { base_stat: 64, stat: { name: 'special-defense' } }, { base_stat: 43, stat: { name: 'speed' } }], species: { url: '' } },
        { id: 25, name: 'pikachu', sprites: { other: { 'official-artwork': { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' } }, front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png' }, types: [{ type: { name: 'electric' } }], stats: [{ base_stat: 35, stat: { name: 'hp' } }, { base_stat: 55, stat: { name: 'attack' } }, { base_stat: 40, stat: { name: 'defense' } }, { base_stat: 50, stat: { name: 'special-attack' } }, { base_stat: 50, stat: { name: 'special-defense' } }, { base_stat: 90, stat: { name: 'speed' } }], species: { url: '' } },
        { id: 6, name: 'charizard', sprites: { other: { 'official-artwork': { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png' } }, front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png' }, types: [{ type: { name: 'fire' } }, { type: { name: 'flying' } }], stats: [{ base_stat: 78, stat: { name: 'hp' } }, { base_stat: 84, stat: { name: 'attack' } }, { base_stat: 78, stat: { name: 'defense' } }, { base_stat: 109, stat: { name: 'special-attack' } }, { base_stat: 85, stat: { name: 'special-defense' } }, { base_stat: 100, stat: { name: 'speed' } }], species: { url: '' } }
    ];
    
    allPokemon = offlinePokemon;
    displayedPokemon = offlinePokemon;
    renderPokemon(offlinePokemon);
    loadMoreBtn.style.display = 'none';
    
    console.log('📱 已加载离线演示数据');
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

// 获取宝可梦中文名称
function getPokemonChineseName(pokemon) {
    return POKEMON_CHINESE_NAMES[pokemon.id] || pokemon.name;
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
    const chineseName = getPokemonChineseName(pokemon);
    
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
                 alt="${chineseName}"
                 loading="lazy"
                 onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png'">
            <div class="pokemon-name">${chineseName}</div>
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
    
    const chineseName = getPokemonChineseName(pokemon);
    
    try {
        // 获取物种信息(中文描述)
        const speciesResponse = await fetch(pokemon.species.url);
        const speciesData = await speciesResponse.json();
        
        // 获取中文描述
        const chineseEntry = speciesData.flavor_text_entries.find(
            entry => entry.language.name === 'zh-Hans'
        );
        const description = chineseEntry ? chineseEntry.flavor_text.replace(/\f/g, ' ') : '';
        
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
                         alt="${chineseName}">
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
                    <h2>${chineseName}</h2>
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
                            <div style="font-weight: 600;">${POKEMON_CHINESE_NAMES[evo.id] || evo.name}</div>
                            <div style="color: #999; font-size: 12px;">#${String(evo.id).padStart(3, '0')}</div>
                        </div>
                        ${index < evolutionChain.length - 1 ? '<div class="evolution-arrow">→</div>' : ''}
                    `).join('')}
                </div>
            ` : ''}
        `;
    } catch (error) {
        console.error('加载详情失败:', error);
        // 使用中文名称显示基本信息
        const isFavorited = favorites.includes(pokemon.id);
        const compareIndex = compareList.findIndex(p => p.id === pokemon.id);
        const imageUrl = pokemon.sprites.other['official-artwork'].front_default || 
                         pokemon.sprites.front_default;
        
        modalBody.innerHTML = `
            <div class="pokemon-detail">
                <div class="detail-image">
                    <img src="${imageUrl}" alt="${chineseName}">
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
                    <h2>${chineseName}</h2>
                    <div class="detail-number">#${String(pokemon.id).padStart(3, '0')}</div>
                    <div class="pokemon-types">
                        ${pokemon.types.map(t => 
                            `<span class="type-badge type-${t.type.name}">${getTypeName(t.type.name)}</span>`
                        ).join('')}
                    </div>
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
                    </div>
                </div>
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
    
    const filtered = allPokemon.filter(pokemon => {
        const chineseName = getPokemonChineseName(pokemon);
        return pokemon.name.toLowerCase().includes(query) ||
               chineseName.includes(query) ||
               String(pokemon.id).includes(query);
    });
    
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
        const chineseName = getPokemonChineseName(pokemon);
        return `
            <div class="favorite-item" onclick="showPokemonDetail(allPokemon.find(p => p.id === ${pokemon.id})); closeFavoritesSidebar();">
                <img src="${imageUrl}" alt="${chineseName}">
                <div class="favorite-item-info">
                    <h3>${chineseName}</h3>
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
                const chineseName = getPokemonChineseName(pokemon);
                
                return `
                    <div class="compare-card">
                        <img src="${imageUrl}" alt="${chineseName}">
                        <h3 style="text-transform: capitalize; margin-bottom: 10px;">${chineseName}</h3>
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
