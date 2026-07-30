// ===== 宠宝乐园 - 核心应用逻辑 =====

// ========== 数据定义 ==========

// 宠物图鉴（12种宠物，渐进解锁）
const PET_DEFS = [
    { id: 'cat',      name: '小橘猫',   emoji: '🐱', price: 0,   desc: '初始伙伴，活泼可爱' },
    { id: 'dog',      name: '小金毛',   emoji: '🐶', price: 80,  desc: '忠诚伙伴，活力满满' },
    { id: 'rabbit',   name: '垂耳兔',   emoji: '🐰', price: 150, desc: '软萌温柔，喜欢胡萝卜' },
    { id: 'panda',    name: '大熊猫',   emoji: '🐼', price: 250, desc: '国宝级伙伴，憨态可掬' },
    { id: 'penguin',  name: '小企鹅',   emoji: '🐧', price: 350, desc: '来自南极的小绅士' },
    { id: 'koala',    name: '考拉',     emoji: '🐨', price: 450, desc: '爱睡觉的澳洲萌物' },
    { id: 'monkey',   name: '小猴子',   emoji: '🐵', price: 550, desc: '机灵调皮，上蹿下跳' },
    { id: 'pig',      name: '小粉猪',   emoji: '🐷', price: 700, desc: '圆滚滚的快乐小猪' },
    { id: 'frog',     name: '蛙蛙',     emoji: '🐸', price: 850, desc: '呱呱呱，池塘霸主' },
    { id: 'unicorn',  name: '独角兽',   emoji: '🦄', price: 1200,desc: '传说中的神兽，稀有珍品' },
    { id: 'dragon',   name: '小龙',     emoji: '🐲', price: 1800,desc: '威风凛凛的迷你龙' },
    { id: 'alien',    name: '外星宠',   emoji: '👽', price: 2500,desc: '来自宇宙的神秘来客' },
];

// 食物定义
const FOOD_DEFS = [
    { id: 'apple',    name: '苹果',   emoji: '🍎', price: 5,  hunger: 15, happy: 5,  desc: '甜甜的，宠物喜欢' },
    { id: 'carrot',   name: '胡萝卜', emoji: '🥕', price: 8,  hunger: 20, happy: 8,  desc: '健康蔬菜，营养满分' },
    { id: 'fish',     name: '小鱼干', emoji: '🐟', price: 12, hunger: 25, happy: 15, desc: '猫咪最爱，幸福感爆棚' },
    { id: 'meat',     name: '肉骨头', emoji: '🦴', price: 15, hunger: 35, happy: 20, desc: '大块朵颐，饱腹感强' },
    { id: 'cake',     name: '小蛋糕', emoji: '🍰', price: 20, hunger: 30, happy: 35, desc: '甜蜜美味，心情大好' },
    { id: 'icecream', name: '冰淇淋', emoji: '🍦', price: 25, hunger: 20, happy: 40, desc: '冰凉快乐，夏日必备' },
];

// 默认任务定义
const DEFAULT_TASKS = [
    // 学业
    { id: 'study_read',   cat: 'study', name: '课外阅读20分钟', desc: '读完一个小故事', points: 8 },
    { id: 'study_homework', cat: 'study', name: '完成家庭作业',   desc: '认真检查不留错', points: 15 },
    { id: 'study_review', cat: 'study', name: '复习今日功课',     desc: '回顾课堂笔记',   points: 10 },
    { id: 'study_calc',   cat: 'study', name: '口算/计算练习',   desc: '完成一页练习',   points: 8 },
    // 家务
    { id: 'house_bed',    cat: 'house', name: '整理床铺',         desc: '叠好被子',       points: 5 },
    { id: 'house_desk',   cat: 'house', name: '收拾书桌',         desc: '书本摆放整齐',   points: 5 },
    { id: 'house_trash',  cat: 'house', name: '倒垃圾',           desc: '垃圾分类投放',   points: 5 },
    { id: 'house_dish',   cat: 'house', name: '帮忙洗碗',         desc: '擦干放好',       points: 10 },
    { id: 'house_floor',  cat: 'house', name: '扫地/拖地',        desc: '地面干净整洁',   points: 10 },
    // 运动
    { id: 'sport_jump',   cat: 'sport', name: '跳绳100个',        desc: '一口气跳完',     points: 8 },
    { id: 'sport_run',    cat: 'sport', name: '户外运动30分钟',   desc: '跑步、骑车等',   points: 12 },
    { id: 'sport_stretch',cat: 'sport', name: '拉伸/体操',        desc: '舒展筋骨',       points: 6 },
    { id: 'sport_ball',   cat: 'sport', name: '球类运动',         desc: '篮球、足球等',   points: 10 },
];

const TASK_CATEGORIES = {
    study: { name: '学业', icon: '📚', color: '#667eea' },
    house: { name: '家务', icon: '🏠', color: '#f59e0b' },
    sport: { name: '运动', icon: '⚽', color: '#52c41a' },
};

// ========== 状态管理 ==========

let state = {
    childName: '小朋友',
    points: 0,
    ownedPets: ['cat'],
    activePetId: 'cat',
    petStates: {}, // { petId: { hunger, happy, exp, level, lastUpdate } }
    foodInventory: {}, // { foodId: count }
    tasks: [], // 用户自定义任务（初始为默认）
    completedTasks: {}, // { date: { taskId: true } }
    currentDate: null,
    settings: {
        taskPoints: {}, // 可覆盖的积分值 { taskId: points }
    },
    stats: {
        totalTasksDone: 0,
        totalPointsEarned: 0,
    },
};

// ========== 持久化 ==========

const STORAGE_KEY = 'petRewardApp_v1';

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch(e) {
        console.error('保存失败:', e);
    }
}

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const loaded = JSON.parse(saved);
            state = { ...state, ...loaded };
        } else {
            // 首次初始化
            state.tasks = [...DEFAULT_TASKS];
            initPetState('cat');
            saveState();
        }
    } catch(e) {
        console.error('加载失败:', e);
        state.tasks = [...DEFAULT_TASKS];
        initPetState('cat');
    }
}

// ========== 宠物状态 ==========

function initPetState(petId) {
    if (!state.petStates[petId]) {
        state.petStates[petId] = {
            hunger: 60,
            happy: 60,
            exp: 0,
            level: 1,
            lastUpdate: Date.now(),
        };
    }
}

function getActivePetState() {
    return state.petStates[state.activePetId] || { hunger: 60, happy: 60, exp: 0, level: 1 };
}

function updatePetStatus() {
    const now = Date.now();
    Object.keys(state.petStates).forEach(petId => {
        const ps = state.petStates[petId];
        const hoursPassed = (now - ps.lastUpdate) / (1000 * 60 * 60);
        if (hoursPassed > 0.5) {
            // 每小时饱食度-2，心情-1
            ps.hunger = Math.max(0, ps.hunger - hoursPassed * 2);
            ps.happy = Math.max(0, ps.happy - hoursPassed * 1);
            ps.lastUpdate = now;
        }
    });
    saveState();
}

function getPetMood(hunger, happy) {
    const avg = (hunger + happy) / 2;
    if (avg >= 80) return { text: '非常开心！', icon: '😊' };
    if (avg >= 60) return { text: '心情不错', icon: '🙂' };
    if (avg >= 40) return { text: '有点饿...', icon: '😐' };
    if (avg >= 20) return { text: '不太开心', icon: '😟' };
    return { text: '需要照顾！', icon: '😢' };
}

function expToNext(level) {
    return level * 50;
}

function addExp(petId, amount) {
    initPetState(petId);
    const ps = state.petStates[petId];
    ps.exp += amount;
    let leveledUp = false;
    while (ps.exp >= expToNext(ps.level)) {
        ps.exp -= expToNext(ps.level);
        ps.level++;
        leveledUp = true;
    }
    return leveledUp;
}

// ========== 日期 ==========

function getTodayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function formatDateChinese() {
    const d = new Date();
    const weekDays = ['日','一','二','三','四','五','六'];
    return `${d.getMonth()+1}月${d.getDate()}日 星期${weekDays[d.getDay()]}`;
}

function getTodayCompleted() {
    const today = getTodayStr();
    return state.completedTasks[today] || {};
}

// ========== 页面渲染 ==========

let currentPage = 'home';

function renderPage(pageName) {
    currentPage = pageName;
    const main = document.getElementById('mainContent');
    
    // 更新导航高亮
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === pageName);
    });

    let html = '';
    switch(pageName) {
        case 'home':     html = renderHome(); break;
        case 'tasks':    html = renderTasks(); break;
        case 'shop':     html = renderShop(); break;
        case 'collection': html = renderCollection(); break;
        case 'settings': html = renderSettings(); break;
    }

    // 用平滑替换
    main.style.opacity = '0';
    setTimeout(() => {
        main.innerHTML = html;
        main.style.opacity = '1';
        bindPageEvents(pageName);
    }, 150);
}

// ===== 首页 =====
function renderHome() {
    updatePetStatus();
    const petDef = PET_DEFS.find(p => p.id === state.activePetId);
    const ps = getActivePetState();
    const mood = getPetMood(ps.hunger, ps.happy);
    const expMax = expToNext(ps.level);

    const petSwitcherHTML = state.ownedPets.map(petId => {
        const def = PET_DEFS.find(p => p.id === petId);
        return `<div class="pet-slot ${petId === state.activePetId ? 'active' : ''}" data-pet="${petId}">${def.emoji}</div>`;
    }).join('');

    return `
    <div class="page active">
        <div class="pet-stage" id="petStage">
            <div class="pet-clouds">
                <span class="pet-cloud">☁️</span>
                <span class="pet-cloud">☁️</span>
            </div>
            <div class="pet-mood-bubble">${mood.icon} ${mood.text}</div>
            <div class="pet-display" id="petDisplay">${petDef.emoji}</div>
            <div class="pet-name-display">${petDef.name} · Lv.${ps.level}</div>
        </div>

        <div class="card">
            <div class="card-title">📊 宠物状态</div>
            <div class="stats-container">
                <div class="stat-row">
                    <span class="stat-icon">🍖</span>
                    <div class="stat-info">
                        <div class="stat-header"><span class="stat-label">饱食度</span><span class="stat-value">${Math.round(ps.hunger)}/100</span></div>
                        <div class="stat-bar"><div class="stat-fill hunger" style="width:${ps.hunger}%"></div></div>
                    </div>
                </div>
                <div class="stat-row">
                    <span class="stat-icon">😊</span>
                    <div class="stat-info">
                        <div class="stat-header"><span class="stat-label">心情值</span><span class="stat-value">${Math.round(ps.happy)}/100</span></div>
                        <div class="stat-bar"><div class="stat-fill happy" style="width:${ps.happy}%"></div></div>
                    </div>
                </div>
                <div class="stat-row">
                    <span class="stat-icon">⭐</span>
                    <div class="stat-info">
                        <div class="stat-header"><span class="stat-label">经验值</span><span class="stat-value">${Math.round(ps.exp)}/${expMax}</span></div>
                        <div class="stat-bar"><div class="stat-fill exp" style="width:${(ps.exp/expMax)*100}%"></div></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-title">🐾 我的宠物</div>
            <div class="pet-switcher">${petSwitcherHTML}</div>
        </div>

        <div class="quick-actions">
            <button class="quick-btn" id="quickFeed">
                <span class="quick-btn-icon">🍎</span>
                <span>喂食</span>
            </button>
            <button class="quick-btn" id="quickPlay">
                <span class="quick-btn-icon">🎾</span>
                <span>玩耍</span>
            </button>
        </div>
    </div>`;
}

// ===== 任务页 =====
function renderTasks() {
    const todayCompleted = getTodayCompleted();
    const completedCount = Object.keys(todayCompleted).length;
    const totalTasks = state.tasks.length;
    const todayPoints = state.tasks
        .filter(t => todayCompleted[t.id])
        .reduce((sum, t) => sum + getTaskPoints(t), 0);

    let categoriesHTML = Object.keys(TASK_CATEGORIES).map(catKey => {
        const cat = TASK_CATEGORIES[catKey];
        const tasks = state.tasks.filter(t => t.cat === catKey);
        if (tasks.length === 0) return '';
        
        const tasksHTML = tasks.map(task => {
            const isDone = todayCompleted[task.id];
            const points = getTaskPoints(task);
            return `
            <div class="task-item ${isDone ? 'completed' : ''}" data-task="${task.id}">
                <div class="task-check ${isDone ? 'checked' : ''}" data-task-check="${task.id}">
                    <span class="check-icon">✓</span>
                </div>
                <div class="task-content">
                    <div class="task-name ${isDone ? 'completed' : ''}">${task.name}</div>
                    <div class="task-desc">${task.desc || ''}</div>
                </div>
                <div class="task-reward">💎${points}</div>
            </div>`;
        }).join('');

        return `
        <div class="task-category">
            <div class="task-category-header">
                <span>${cat.icon}</span>
                <span style="color:${cat.color}">${cat.name}</span>
            </div>
            ${tasksHTML}
        </div>`;
    }).join('');

    return `
    <div class="page active">
        <div class="task-date">📅 ${formatDateChinese()}</div>
        <div class="task-summary">
            <div class="task-summary-item">
                <div class="task-summary-num">${completedCount}/${totalTasks}</div>
                <div class="task-summary-label">今日完成</div>
            </div>
            <div class="task-summary-item">
                <div class="task-summary-num">💎${todayPoints}</div>
                <div class="task-summary-label">今日积分</div>
            </div>
            <div class="task-summary-item">
                <div class="task-summary-num">${Math.round(completedCount/totalTasks*100)}%</div>
                <div class="task-summary-label">完成率</div>
            </div>
        </div>
        ${categoriesHTML}
        <button class="add-btn" id="addTaskBtn">➕ 添加自定义任务</button>
    </div>`;
}

// ===== 商店页 =====
let shopTab = 'food';

function renderShop() {
    let itemsHTML = '';
    if (shopTab === 'food') {
        itemsHTML = FOOD_DEFS.map(food => {
            const count = state.foodInventory[food.id] || 0;
            const canAfford = state.points >= food.price;
            return `
            <div class="shop-item">
                ${count > 0 ? `<div class="inventory-count">x${count}</div>` : ''}
                <span class="shop-item-icon">${food.emoji}</span>
                <div class="shop-item-name">${food.name}</div>
                <div class="shop-item-desc">${food.desc}</div>
                <div class="shop-item-effect">🍖+${food.hunger} 😊+${food.happy}</div>
                <div class="shop-item-price">💎${food.price}</div>
                <button class="shop-item-btn buy" data-buy-food="${food.id}" ${canAfford ? '' : 'disabled'}>
                    ${canAfford ? '购买' : '积分不足'}
                </button>
            </div>`;
        }).join('');
    } else {
        itemsHTML = PET_DEFS.filter(p => p.price > 0).map(pet => {
            const owned = state.ownedPets.includes(pet.id);
            const canAfford = state.points >= pet.price;
            return `
            <div class="shop-item ${owned ? 'owned' : ''}">
                ${owned ? '<div class="shop-badge">已拥有</div>' : ''}
                <span class="shop-item-icon">${pet.emoji}</span>
                <div class="shop-item-name">${pet.name}</div>
                <div class="shop-item-desc">${pet.desc}</div>
                <div class="shop-item-price">💎${pet.price}</div>
                <button class="shop-item-btn ${owned ? 'owned' : (canAfford ? 'buy' : 'locked')}" 
                    data-buy-pet="${pet.id}" ${owned || !canAfford ? 'disabled' : ''}>
                    ${owned ? '已解锁' : (canAfford ? '解锁' : '积分不足')}
                </button>
            </div>`;
        }).join('');
    }

    return `
    <div class="page active">
        <div class="shop-tabs">
            <div class="shop-tab ${shopTab === 'food' ? 'active' : ''}" data-shop-tab="food">🍔 食物</div>
            <div class="shop-tab ${shopTab === 'pet' ? 'active' : ''}" data-shop-tab="pet">🐾 宠物</div>
        </div>
        <div class="shop-grid">${itemsHTML}</div>
    </div>`;
}

// ===== 图鉴页 =====
function renderCollection() {
    const cardsHTML = PET_DEFS.map(pet => {
        const owned = state.ownedPets.includes(pet.id);
        const ps = state.petStates[pet.id];
        return `
        <div class="collection-card ${owned ? '' : 'locked'}" data-collection-pet="${pet.id}">
            <div class="collection-icon ${owned ? '' : 'locked'}">${owned ? pet.emoji : '❓'}</div>
            <div class="collection-name">${owned ? pet.name : '???'}</div>
            ${owned ? (ps ? `<div class="collection-lock">Lv.${ps.level}</div>` : '') : `<div class="collection-lock">💎${pet.price}</div>`}
        </div>`;
    }).join('');

    const ownedCount = state.ownedPets.length;
    
    return `
    <div class="page active">
        <div class="card" style="text-align:center; background:var(--bg-gradient); color:white;">
            <div style="font-size:14px; opacity:0.9;">已收集宠物</div>
            <div style="font-size:28px; font-weight:700; margin-top:4px;">${ownedCount} / ${PET_DEFS.length}</div>
            <div style="margin-top:8px; height:8px; background:rgba(255,255,255,0.3); border-radius:4px; overflow:hidden;">
                <div style="height:100%; background:white; width:${ownedCount/PET_DEFS.length*100}%; border-radius:4px; transition:width 0.5s;"></div>
            </div>
        </div>
        <div class="collection-grid">${cardsHTML}</div>
    </div>`;
}

// ===== 设置页 =====
function renderSettings() {
    return `
    <div class="page active">
        <div class="settings-group">
            <div class="settings-item">
                <span class="settings-label">👶 小朋友名字</span>
                <input type="text" class="text-input" id="childNameInput" value="${state.childName}" style="width:120px; margin:0; text-align:right;" maxlength="10">
            </div>
        </div>

        <div class="card">
            <div class="card-title">📋 积分规则设置</div>
            <div style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">点击数字可直接修改各项任务的积分奖励</div>
        </div>

        ${Object.keys(TASK_CATEGORIES).map(catKey => {
            const cat = TASK_CATEGORIES[catKey];
            const tasks = state.tasks.filter(t => t.cat === catKey);
            if (tasks.length === 0) return '';
            const itemsHTML = tasks.map(task => `
                <div class="settings-item">
                    <span class="settings-label">${task.name}</span>
                    <input type="number" class="settings-input" data-task-points="${task.id}" value="${getTaskPoints(task)}" min="1" max="999">
                </div>
            `).join('');
            return `
            <div class="settings-group">
                <div style="padding:12px 16px; background:var(--bg-light); font-weight:700; font-size:14px; display:flex; align-items:center; gap:6px;">
                    ${cat.icon} ${cat.name}
                </div>
                ${itemsHTML}
            </div>`;
        }).join('')}

        <div class="card">
            <div class="card-title">📈 统计数据</div>
            <div class="stat-row" style="margin-bottom:8px;">
                <span class="stat-icon">✅</span>
                <div class="stat-info"><div class="stat-label">累计完成任务</div></div>
                <span class="stat-value">${state.stats.totalTasksDone} 个</span>
            </div>
            <div class="stat-row">
                <span class="stat-icon">💎</span>
                <div class="stat-info"><div class="stat-label">累计获得积分</div></div>
                <span class="stat-value">${state.stats.totalPointsEarned} 分</span>
            </div>
        </div>

        <button class="btn-danger" id="resetBtn" style="margin-top:16px;">🗑️ 重置所有数据</button>
        <div style="text-align:center; color:var(--text-light); font-size:12px; margin-top:16px; padding-bottom:20px;">
            宠宝乐园 v1.0<br>用爱与陪伴，一起成长
        </div>
    </div>`;
}

// ========== 事件绑定 ==========

function bindPageEvents(page) {
    switch(page) {
        case 'home': bindHomeEvents(); break;
        case 'tasks': bindTaskEvents(); break;
        case 'shop': bindShopEvents(); break;
        case 'collection': bindCollectionEvents(); break;
        case 'settings': bindSettingsEvents(); break;
    }
}

function bindHomeEvents() {
    // 宠物切换
    document.querySelectorAll('.pet-slot').forEach(slot => {
        slot.addEventListener('click', () => {
            const petId = slot.dataset.pet;
            state.activePetId = petId;
            saveState();
            renderPage('home');
        });
    });

    // 喂食快捷按钮 → 弹出食物选择面板
    document.getElementById('quickFeed')?.addEventListener('click', () => {
        smartFeed();
    });

    // 玩耍
    document.getElementById('quickPlay')?.addEventListener('click', () => {
        playWithPet();
    });

    // 点击宠物互动
    document.getElementById('petDisplay')?.addEventListener('click', () => {
        const el = document.getElementById('petDisplay');
        el.classList.add('happy');
        setTimeout(() => el.classList.remove('happy'), 500);
        // 小幅增加心情
        const ps = getActivePetState();
        ps.happy = Math.min(100, ps.happy + 2);
        saveState();
        showToast('🐾 宠物很开心！');
    });
}

function bindTaskEvents() {
    document.querySelectorAll('.task-check').forEach(check => {
        check.addEventListener('click', (e) => {
            e.stopPropagation();
            const taskId = check.dataset.taskCheck;
            toggleTask(taskId);
        });
    });

    // 整行也可点击
    document.querySelectorAll('.task-item').forEach(item => {
        item.addEventListener('click', () => {
            const taskId = item.dataset.task;
            toggleTask(taskId);
        });
    });

    document.getElementById('addTaskBtn')?.addEventListener('click', showAddTaskModal);
}

function bindShopEvents() {
    document.querySelectorAll('.shop-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            shopTab = tab.dataset.shopTab;
            renderPage('shop');
        });
    });

    document.querySelectorAll('[data-buy-food]').forEach(btn => {
        btn.addEventListener('click', () => buyFood(btn.dataset.buyFood));
    });

    document.querySelectorAll('[data-buy-pet]').forEach(btn => {
        btn.addEventListener('click', () => buyPet(btn.dataset.buyPet));
    });
}

function bindCollectionEvents() {
    document.querySelectorAll('.collection-card').forEach(card => {
        card.addEventListener('click', () => {
            const petId = card.dataset.collectionPet;
            const pet = PET_DEFS.find(p => p.id === petId);
            const owned = state.ownedPets.includes(petId);
            if (owned) {
                const ps = state.petStates[petId];
                showModal({
                    icon: pet.emoji,
                    title: pet.name,
                    text: `${pet.desc}\n等级: Lv.${ps?.level || 1}\n饱食: ${Math.round(ps?.hunger || 0)} | 心情: ${Math.round(ps?.happy || 0)}`,
                    buttons: [
                        { text: '设为当前', action: () => { state.activePetId = petId; saveState(); renderPage('home'); } },
                        { text: '关闭', action: closeModal },
                    ]
                });
            } else {
                showModal({
                    icon: '❓',
                    title: '未解锁',
                    text: `${pet.name}\n${pet.desc}\n需要 💎${pet.price} 积分解锁`,
                    buttons: [{ text: '去商店', action: () => { closeModal(); shopTab='pet'; renderPage('shop'); } }]
                });
            }
        });
    });
}

function bindSettingsEvents() {
    // 名字修改
    document.getElementById('childNameInput')?.addEventListener('change', (e) => {
        state.childName = e.target.value.trim() || '小朋友';
        saveState();
        updateHeader();
        showToast('名字已更新');
    });

    // 积分修改
    document.querySelectorAll('[data-task-points]').forEach(input => {
        input.addEventListener('change', (e) => {
            const taskId = e.target.dataset.taskPoints;
            const val = Math.max(1, Math.min(999, parseInt(e.target.value) || 1));
            state.settings.taskPoints[taskId] = val;
            e.target.value = val;
            saveState();
        });
    });

    // 重置
    document.getElementById('resetBtn')?.addEventListener('click', () => {
        showModal({
            icon: '⚠️',
            title: '确认重置？',
            text: '所有积分、宠物、任务记录都将清空，此操作不可恢复！',
            buttons: [
                { text: '取消', action: closeModal, class: 'cancel' },
                { text: '确认重置', action: () => {
                    localStorage.removeItem(STORAGE_KEY);
                    location.reload();
                }, class: 'confirm' },
            ]
        });
    });
}

// ========== 核心功能 ==========

function getTaskPoints(task) {
    return state.settings.taskPoints[task.id] ?? task.points;
}

function toggleTask(taskId) {
    const today = getTodayStr();
    if (!state.completedTasks[today]) state.completedTasks[today] = {};
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    const isCompleted = state.completedTasks[today][taskId];
    
    if (isCompleted) {
        // 取消完成，扣回积分
        delete state.completedTasks[today][taskId];
        const points = getTaskPoints(task);
        state.points -= points;
        state.stats.totalTasksDone--;
        state.stats.totalPointsEarned -= points;
        showToast(`已取消，扣除 💎${points}`);
    } else {
        // 完成任务，获得积分
        state.completedTasks[today][taskId] = true;
        const points = getTaskPoints(task);
        state.points += points;
        state.stats.totalTasksDone++;
        state.stats.totalPointsEarned += points;
        
        // 宠物获得经验
        const leveledUp = addExp(state.activePetId, points);
        
        // 飞出积分动画
        flyPoints(points);
        
        if (leveledUp) {
            setTimeout(() => {
                const ps = getActivePetState();
                showModal({
                    icon: '🎉',
                    title: '升级了！',
                    text: `${PET_DEFS.find(p=>p.id===state.activePetId).name} 升到了 Lv.${ps.level}！`,
                    buttons: [{ text: '太棒了', action: closeModal }]
                });
            }, 800);
        }
    }

    saveState();
    updateHeader();
    
    // 局部刷新任务列表
    setTimeout(() => {
        if (currentPage === 'tasks') renderPage('tasks');
    }, 300);
}

function buyFood(foodId) {
    const food = FOOD_DEFS.find(f => f.id === foodId);
    if (!food) return;
    if (state.points < food.price) {
        showToast('积分不足！');
        return;
    }
    state.points -= food.price;
    state.foodInventory[foodId] = (state.foodInventory[foodId] || 0) + 1;
    saveState();
    updateHeader();
    showToast(`购买 ${food.name} x1`);
    renderPage('shop');
}

function buyPet(petId) {
    const pet = PET_DEFS.find(p => p.id === petId);
    if (!pet) return;
    if (state.ownedPets.includes(petId)) return;
    if (state.points < pet.price) {
        showToast('积分不足！');
        return;
    }
    state.points -= pet.price;
    state.ownedPets.push(petId);
    initPetState(petId);
    saveState();
    updateHeader();
    
    // 解锁动画
    showUnlockAnimation(pet);
}

function feedPet(foodId) {
    const food = FOOD_DEFS.find(f => f.id === foodId);
    if (!food) return;
    if (!state.foodInventory[foodId] || state.foodInventory[foodId] <= 0) {
        showToast('没有这个食物了！');
        return;
    }

    state.foodInventory[foodId]--;
    initPetState(state.activePetId);
    const ps = state.petStates[state.activePetId];
    ps.hunger = Math.min(100, ps.hunger + food.hunger);
    ps.happy = Math.min(100, ps.happy + food.happy);
    
    // 喂食动画
    const petEl = document.getElementById('petDisplay');
    if (petEl) {
        petEl.classList.add('eating');
        setTimeout(() => petEl.classList.remove('eating'), 900);
    }
    
    saveState();
    showToast(`${food.emoji} 喂了 ${food.name}！🍖+${food.hunger} 😊+${food.happy}`);
    
    setTimeout(() => {
        if (currentPage === 'home') renderPage('home');
    }, 500);
}

function playWithPet() {
    const ps = getActivePetState();
    if (ps.hunger < 20) {
        showToast('宠物太饿了，先喂点东西吧！');
        return;
    }
    ps.happy = Math.min(100, ps.happy + 10);
    ps.hunger = Math.max(0, ps.hunger - 5);
    
    const petEl = document.getElementById('petDisplay');
    if (petEl) {
        petEl.classList.add('happy');
        setTimeout(() => petEl.classList.remove('happy'), 500);
    }
    
    // 小概率获得经验
    addExp(state.activePetId, 3);
    saveState();
    showToast('🎾 玩耍很开心！😊+10');
    
    setTimeout(() => {
        if (currentPage === 'home') renderPage('home');
    }, 500);
}

// 智能喂食：自动选择库存中的食物
function smartFeed() {
    // 优先喂饱食度提升多的
    const available = FOOD_DEFS.filter(f => state.foodInventory[f.id] > 0);
    if (available.length === 0) {
        showModal({
            icon: '🍽️',
            title: '没有食物了',
            text: '去商店购买食物来喂养宠物吧！',
            buttons: [
                { text: '去商店', action: () => { closeModal(); shopTab='food'; renderPage('shop'); } },
                { text: '关闭', action: closeModal, class: 'cancel' },
            ]
        });
        return;
    }
    
    // 选择面板
    const itemsHTML = available.map(food => `
        <div style="display:flex; align-items:center; gap:8px; padding:10px; background:var(--bg-light); border-radius:12px; margin-bottom:8px; cursor:pointer;" data-feed="${food.id}">
            <span style="font-size:28px;">${food.emoji}</span>
            <div style="flex:1; text-align:left;">
                <div style="font-weight:600;">${food.name}</div>
                <div style="font-size:12px; color:var(--text-secondary);">🍖+${food.hunger} 😊+${food.happy} | 库存x${state.foodInventory[food.id]}</div>
            </div>
        </div>
    `).join('');

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:320px;">
            <div style="font-size:32px; margin-bottom:8px;">🍽️</div>
            <div class="modal-title">选择食物</div>
            <div style="margin:12px 0 16px;">${itemsHTML}</div>
            <button class="modal-btn cancel" onclick="this.closest('.modal-overlay').remove()">关闭</button>
        </div>
    `;
    document.getElementById('modalContainer').appendChild(modal);
    
    modal.querySelectorAll('[data-feed]').forEach(item => {
        item.addEventListener('click', () => {
            modal.remove();
            feedPet(item.dataset.feed);
        });
    });
}

// ========== UI 组件 ==========

function showModal({ icon, title, text, buttons }) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    const btnsHTML = (buttons || [{ text: '确定', action: closeModal }]).map((btn, i) => 
        `<button class="modal-btn ${btn.class || (i === 0 && buttons.length > 1 ? 'cancel' : 'confirm')}" data-btn-i="${i}">${btn.text}</button>`
    ).join('');

    overlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-icon">${icon || '✨'}</div>
            <div class="modal-title">${title || ''}</div>
            <div class="modal-text">${(text || '').replace(/\n/g, '<br>')}</div>
            <div class="modal-buttons">${btnsHTML}</div>
        </div>
    `;
    document.getElementById('modalContainer').appendChild(overlay);
    
    overlay.querySelectorAll('[data-btn-i]').forEach((btn, i) => {
        btn.addEventListener('click', () => buttons[i].action());
    });
}

function closeModal() {
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) overlay.remove();
}

function showToast(text) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = text;
    document.getElementById('toastContainer').appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
}

function flyPoints(amount) {
    const pointsEl = document.querySelector('.points-display');
    if (!pointsEl) return;
    const rect = pointsEl.getBoundingClientRect();
    
    const fly = document.createElement('div');
    fly.className = 'points-flying';
    fly.textContent = `+💎${amount}`;
    fly.style.left = (rect.left + rect.width/2 - 20) + 'px';
    fly.style.top = (rect.top + rect.height + 10) + 'px';
    document.body.appendChild(fly);
    setTimeout(() => fly.remove(), 1000);
    
    pointsEl.classList.add('bump');
    setTimeout(() => pointsEl.classList.remove('bump'), 400);
}

function showUnlockAnimation(pet) {
    const overlay = document.createElement('div');
    overlay.className = 'unlock-overlay';
    
    // 彩带
    let confettiHTML = '';
    const colors = ['#ff6b6b','#feca57','#48dbfb','#1dd1a1','#5f27cd','#ff9ff3'];
    for (let i = 0; i < 30; i++) {
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = 8 + Math.random() * 8;
        confettiHTML += `<div class="confetti" style="left:${left}%; background:${color}; width:${size}px; height:${size}px; animation-delay:${delay}s; border-radius:${Math.random()>0.5?'50%':'2px'};"></div>`;
    }
    
    overlay.innerHTML = `
        ${confettiHTML}
        <div class="unlock-content">
            <div class="unlock-pet">${pet.emoji}</div>
            <div class="unlock-title">🎉 解锁新宠物！</div>
            <div class="unlock-subtitle">${pet.name} · ${pet.desc}</div>
            <button class="unlock-btn">太开心了！</button>
        </div>
    `;
    document.body.appendChild(overlay);
    
    overlay.querySelector('.unlock-btn').addEventListener('click', () => {
        overlay.remove();
        // 自动切换到新宠物
        state.activePetId = pet.id;
        saveState();
        renderPage('home');
    });
}

function showAddTaskModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:340px; text-align:left;">
            <div style="text-align:center; margin-bottom:16px;">
                <div class="modal-icon">➕</div>
                <div class="modal-title">添加自定义任务</div>
            </div>
            <input type="text" class="text-input" id="newTaskName" placeholder="任务名称（如：练字一页）" maxlength="20">
            <input type="text" class="text-input" id="newTaskDesc" placeholder="任务描述（选填）" maxlength="30">
            <div style="display:flex; gap:8px; margin-bottom:12px;">
                ${Object.keys(TASK_CATEGORIES).map(key => 
                    `<button class="modal-btn cat-select" data-cat="${key}" style="flex:1; padding:8px; font-size:13px; background:var(--bg-light); color:var(--text-secondary);">${TASK_CATEGORIES[key].icon} ${TASK_CATEGORIES[key].name}</button>`
                ).join('')}
            </div>
            <input type="number" class="text-input" id="newTaskPoints" placeholder="积分奖励" value="10" min="1" max="99" style="margin-bottom:16px;">
            <div class="modal-buttons">
                <button class="modal-btn cancel" id="cancelAddTask">取消</button>
                <button class="modal-btn confirm" id="confirmAddTask">添加</button>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').appendChild(modal);
    
    let selectedCat = 'study';
    modal.querySelectorAll('.cat-select').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedCat = btn.dataset.cat;
            modal.querySelectorAll('.cat-select').forEach(b => {
                b.style.background = 'var(--bg-light)';
                b.style.color = 'var(--text-secondary)';
            });
            btn.style.background = 'var(--bg-gradient)';
            btn.style.color = 'white';
        });
    });
    modal.querySelector('.cat-select').click(); // 默认选中第一个

    modal.querySelector('#cancelAddTask').addEventListener('click', () => modal.remove());
    modal.querySelector('#confirmAddTask').addEventListener('click', () => {
        const name = modal.querySelector('#newTaskName').value.trim();
        const desc = modal.querySelector('#newTaskDesc').value.trim();
        const points = Math.max(1, Math.min(99, parseInt(modal.querySelector('#newTaskPoints').value) || 10));
        if (!name) { showToast('请输入任务名称'); return; }
        
        const newId = 'custom_' + Date.now();
        state.tasks.push({ id: newId, cat: selectedCat, name, desc, points });
        saveState();
        modal.remove();
        renderPage('tasks');
        showToast('任务添加成功！');
    });
}

// ========== Header更新 ==========

function updateHeader() {
    document.getElementById('childName').textContent = state.childName;
    document.getElementById('pointsValue').textContent = state.points;
    const ps = getActivePetState();
    document.getElementById('petLevel').textContent = ps.level;
}

// ========== 导航 ==========

function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            renderPage(item.dataset.page);
        });
    });
}

// ========== 初始化 ==========

function init() {
    loadState();
    updatePetStatus();
    initPetState(state.activePetId);
    updateHeader();
    initNavigation();
    
    // 主内容区过渡
    document.getElementById('mainContent').style.transition = 'opacity 0.15s';
    
    renderPage('home');
    
    // 每分钟更新一次宠物状态
    setInterval(updatePetStatus, 60000);
}

// 启动
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
