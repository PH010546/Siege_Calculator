const ACTIVE_TAB_STORAGE_KEY = 'sango_active_tab';

// 處理 Tab 切換邏輯
function openTab(evt, tabName) {
    const currentTab = document.getElementById(tabName);
    if (!currentTab) return;

    // 隱藏所有的 tab 內容
    document.querySelectorAll('.tab-content').forEach((tab) => {
        tab.classList.remove('active');
    });

    // 更新底部分頁列的 active 狀態
    document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // 顯示目前的 tab
    currentTab.classList.add('active');
    window.scrollTo(0, 0);
    localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, tabName);
}

// 取得本地時區的今天日期 (YYYY-MM-DD)
function getLocalDateString() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

document.addEventListener("DOMContentLoaded", () => {
    // 設定預設的今天日期給抽卡紀錄
    document.getElementById('gachaDate').value = getLocalDateString();

    // 回到上次開啟的分頁
    const lastTab = localStorage.getItem(ACTIVE_TAB_STORAGE_KEY);
    if (lastTab) {
        openTab(null, lastTab);
    }
});
