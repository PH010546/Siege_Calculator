// 處理 Tab 切換邏輯
function openTab(evt, tabName) {
    // 隱藏所有的 tab 內容
    const tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].style.display = "none";
        tabContents[i].classList.remove("active");
    }

    // 移除所有按鈕的 active 狀態
    const tabBtns = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
    }

    // 顯示目前的 tab 並加上 active 狀態
    const currentTab = document.getElementById(tabName);
    currentTab.style.display = "block";
    currentTab.classList.add("active");
    evt.currentTarget.classList.add("active");
}

// 初始化：設定預設的今天日期給抽卡紀錄
document.addEventListener("DOMContentLoaded", () => {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('gachaDate').value = today;
});