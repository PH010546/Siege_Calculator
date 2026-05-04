document.addEventListener("DOMContentLoaded", () => {
    loadSavedGold();
});

function loadSavedGold() {
    const savedData = localStorage.getItem('savedGoldData');
    if (savedData) {
        const data = JSON.parse(savedData);
        const displayDiv = document.getElementById('savedGoldResult');
        displayDiv.style.display = 'block';
        displayDiv.innerHTML = `💾 上次計算紀錄 (${data.date}): 總計 <strong class="highlight">${data.total}</strong> 金銖`;
    }
}

function addEventInput() {
    const eventList = document.getElementById('eventList');
    
    const eventDiv = document.createElement('div');
    eventDiv.style.display = 'flex';
    eventDiv.style.gap = '10px';
    eventDiv.style.marginBottom = '10px';
    eventDiv.className = 'event-input-row';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.placeholder = '活動名稱';
    nameInput.className = 'event-name';
    nameInput.style.flex = '1';

    const goldInput = document.createElement('input');
    goldInput.type = 'number';
    goldInput.placeholder = '金銖數量';
    goldInput.className = 'event-gold';
    goldInput.min = '0';
    goldInput.style.flex = '1';

    const removeBtn = document.createElement('button');
    removeBtn.innerText = 'X';
    removeBtn.style.backgroundColor = '#cc0000';
    removeBtn.style.color = 'white';
    removeBtn.style.border = 'none';
    removeBtn.style.padding = '0 15px';
    removeBtn.style.cursor = 'pointer';
    removeBtn.style.borderRadius = '5px';
    removeBtn.onclick = function() {
        eventList.removeChild(eventDiv);
    };

    eventDiv.appendChild(nameInput);
    eventDiv.appendChild(goldInput);
    eventDiv.appendChild(removeBtn);

    eventList.appendChild(eventDiv);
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
    display.innerText = total;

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
