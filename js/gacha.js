// Local Storage Key
const GACHA_STORAGE_KEY = 'sango_gacha_history';

// 取得所有紀錄
function getGachaHistory() {
    const history = localStorage.getItem(GACHA_STORAGE_KEY);
    return history ? JSON.parse(history) : [];
}

// 儲存紀錄
function saveGachaHistory(history) {
    localStorage.setItem(GACHA_STORAGE_KEY, JSON.stringify(history));
}

// 處理稀有度變更時的 UI 顯示
function handleRarityChange() {
    const rarity = document.getElementById('rarity').value;
    const nameGroup = document.getElementById('heroNameGroup');
    const nameInput = document.getElementById('heroName');
    const coreGroup = document.getElementById('coreCheckboxGroup');
    const coreCheckbox = document.getElementById('isCore');

    if (rarity === '紫將' || rarity === '藍將') {
        nameGroup.style.display = 'none';
        nameInput.required = false;
        coreGroup.style.display = 'none';
        coreCheckbox.checked = false;
    } else {
        nameGroup.style.display = 'block';
        nameInput.required = true;
        coreGroup.style.display = 'block';
    }
}

// 渲染表格與計算保底
function renderGachaTable() {
    const history = getGachaHistory();
    const tbody = document.getElementById('gacha-list');
    tbody.innerHTML = '';

    let totalCount = history.length;
    let ssrCount = 0;
    let srCount = 0;
    let rCount = 0;

    let pullsSinceSSR = 0;
    let nonCoreSSRCount = 0;

    // 從最舊的紀錄開始計算保底
    history.forEach((record) => {
        pullsSinceSSR++;

        if (record.rarity === '金將') {
            ssrCount++;
            pullsSinceSSR = 0; // 抽到金將，保底重置

            if (record.isCore) {
                nonCoreSSRCount = 0; // 抽到核心，核心保底重置
            } else {
                nonCoreSSRCount++; // 抽到非核心，累加
            }
        } else if (record.rarity === '紫將') {
            srCount++;
        } else if (record.rarity === '藍將') {
            rCount++;
        }
    });

    // 倒序顯示在表格上 (最新的在最上面)
    const sortedHistory = [...history].reverse();

    sortedHistory.forEach((record, index) => {
        const tr = document.createElement('tr');
        
        let displayName = record.name;
        if ((record.rarity === '紫將' || record.rarity === '藍將') && !displayName) {
            displayName = record.rarity;
        }

        let typeDisplay = '-';
        if (record.rarity === '金將') {
            typeDisplay = record.isCore ? '<span style="color: red; font-weight: bold;">核心</span>' : '非核心';
        }

        tr.innerHTML = `
            <td>${record.date}</td>
            <td class="rarity-${record.rarity}">${displayName}</td>
            <td class="rarity-${record.rarity}">${record.rarity}</td>
            <td>${typeDisplay}</td>
            <td><button class="delete-btn" onclick="deleteRecord(${history.length - 1 - index})">刪除</button></td>
        `;
        tbody.appendChild(tr);
    });

    // 更新統計數字
    document.getElementById('total-count').innerText = totalCount;
    document.getElementById('ssr-count').innerText = ssrCount;
    document.getElementById('sr-count').innerText = srCount;
    document.getElementById('r-count').innerText = rCount;

    // 計算保底倒數
    // 30抽保底1金 -> 距離保底 = 30 - 已經抽的次數 (如果 > 30, 代表超過保底, 防呆設最小為0)
    let pitySSR = Math.max(0, 30 - pullsSinceSSR);
    // 5次非核心下次必核心 -> 距離保底 = 5 - 連續非核心次數
    let pityCore = Math.max(0, 5 - nonCoreSSRCount);

    document.getElementById('pity-ssr').innerText = pitySSR;
    document.getElementById('pity-core').innerText = pityCore;
}

// 新增紀錄
document.getElementById('gacha-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const rarity = document.getElementById('rarity').value;
    let name = document.getElementById('heroName').value.trim();
    const date = document.getElementById('gachaDate').value;
    const isCore = document.getElementById('isCore').checked;

    if (rarity === '金將' && !name) {
        alert('請輸入金將名稱！');
        return;
    }

    const newRecord = {
        name: name,
        rarity: rarity,
        date: date,
        isCore: rarity === '金將' ? isCore : false
    };

    const history = getGachaHistory();
    history.push(newRecord);
    saveGachaHistory(history);

    renderGachaTable();

    // 抽完金將後清空輸入框，方便連續輸入
    if (rarity === '金將') {
        document.getElementById('heroName').value = '';
        document.getElementById('isCore').checked = false;
        document.getElementById('heroName').focus();
    }
});

// 刪除單筆紀錄
window.deleteRecord = function(originalIndex) {
    if (confirm('確定要刪除這筆紀錄嗎？')) {
        const history = getGachaHistory();
        history.splice(originalIndex, 1);
        saveGachaHistory(history);
        renderGachaTable();
    }
};

// 清空所有紀錄
window.clearGachaHistory = function() {
    if (confirm('警告：確定要清空所有抽卡紀錄嗎？此動作無法復原！')) {
        localStorage.removeItem(GACHA_STORAGE_KEY);
        renderGachaTable();
    }
};

// 頁面載入時初始化表格與 UI
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('rarity').addEventListener('change', handleRarityChange);
    handleRarityChange(); // 初始化 UI 狀態
    renderGachaTable();
});
