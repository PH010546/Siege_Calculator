document.addEventListener("DOMContentLoaded", () => {
    loadSavedGold();
});

function loadSavedGold() {
    const savedData = localStorage.getItem('savedGoldData');
    if (savedData) {
        const data = JSON.parse(savedData);
        const displayDiv = document.getElementById('savedGoldResult');
        displayDiv.style.display = '';
        displayDiv.innerHTML = `
            <span>💾</span>
            <span>上次計算：總計 <b>${Number(data.total).toLocaleString('zh-TW')}</b> 金銖
                <span class="saved-banner-date">${data.date}</span>
            </span>`;
    }
}

function addEventInput() {
    const eventList = document.getElementById('eventList');

    const eventDiv = document.createElement('div');
    eventDiv.className = 'event-input-row';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.placeholder = '活動名稱';
    nameInput.className = 'event-name';

    const goldInput = document.createElement('input');
    goldInput.type = 'number';
    goldInput.placeholder = '金銖';
    goldInput.className = 'event-gold';
    goldInput.min = '0';
    goldInput.inputMode = 'numeric';

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'icon-btn';
    removeBtn.setAttribute('aria-label', '移除活動');
    removeBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    removeBtn.onclick = function() {
        eventList.removeChild(eventDiv);
    };

    eventDiv.appendChild(nameInput);
    eventDiv.appendChild(goldInput);
    eventDiv.appendChild(removeBtn);

    eventList.appendChild(eventDiv);
    nameInput.focus();
}

function calculateGold() {
    const currentGold = parseInt(document.getElementById('currentGold').value) || 0;
    const currentJade = parseInt(document.getElementById('currentJade').value) || 0;

    let eventsGold = 0;
    const eventGoldInputs = document.querySelectorAll('.event-gold');
    eventGoldInputs.forEach(input => {
        eventsGold += parseInt(input.value) || 0;
    });

    const total = currentGold + currentJade + eventsGold;

    // 顯示結果
    const resultBox = document.getElementById('goldResultBox');
    const display = document.getElementById('totalGoldDisplay');
    resultBox.style.display = 'block';
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'end' });
    display.innerText = total.toLocaleString('zh-TW');

    // 儲存到 localStorage
    const now = new Date();
    const dateStr = now.toLocaleString('zh-TW');
    const dataToSave = {
        total: total,
        date: dateStr
    };
    localStorage.setItem('savedGoldData', JSON.stringify(dataToSave));

    // 更新上方顯示
    loadSavedGold();
}
