function calculateSiege() {
    const marchTime = parseInt(document.getElementById('marchTime').value) || 0;
    let distance = parseInt(document.getElementById('distance').value) || 0;
    const currentStaminaRaw = document.getElementById('currentStamina').value;
    const unitType = document.querySelector('input[name="unitType"]:checked').value;
    const siegeTimeStr = document.getElementById('siegeTime').value;

    if (!siegeTimeStr) {
        alert("請輸入攻城時間！");
        return;
    }

    if (unitType === 'siege' && currentStaminaRaw === "") {
        alert("器械部隊體力為必填！");
        return;
    }

    // 行軍距離上限為 100
    if (distance > 100) {
        distance = 100;
    }

    // 1. 士氣恢復所需基礎時間: 行軍時間 + 距離 * 2
    const moraleMinutesNeeded = marchTime + (distance * 2);
    
    // 2. 體力恢復所需時間
    let staminaMinutesNeeded = 0;
    let currentStamina = 0;
    const hasStaminaInput = currentStaminaRaw !== "";
    if (hasStaminaInput) {
        currentStamina = Math.min(120, Math.max(0, parseInt(currentStaminaRaw)));
        staminaMinutesNeeded = (120 - currentStamina) * 3;
    }

    // 3. 根據部隊類型決定主要計算邏輯
    let finalMinutesNeeded = moraleMinutesNeeded;
    let showStaminaTip = false;
    let showArrivalStamina = false;
    let arrivalStaminaValue = 120;
    let staminaFullDepartureTime = "";

    const [hours, minutes] = siegeTimeStr.split(':').map(Number);
    const siegeDate = new Date();
    siegeDate.setHours(hours, minutes, 0, 0);

    if (unitType === 'siege') {
        // 器械：強制計算體力，到達時一定是 120
        finalMinutesNeeded = Math.max(moraleMinutesNeeded, staminaMinutesNeeded);
        showArrivalStamina = true;
        arrivalStaminaValue = 120;
    } else {
        // 主力：主結果算士氣
        finalMinutesNeeded = moraleMinutesNeeded;
        if (hasStaminaInput) {
            // 計算到達時體力 = 目前體力 + (總時間 / 3)
            arrivalStaminaValue = Math.min(120, currentStamina + Math.floor(finalMinutesNeeded / 3));
            showArrivalStamina = true;

            // 額外計算回滿體力時間
            const totalWithStamina = Math.max(moraleMinutesNeeded, staminaMinutesNeeded);
            const staminaFullDate = new Date(siegeDate.getTime() - totalWithStamina * 60000);
            staminaFullDepartureTime = `${staminaFullDate.getHours().toString().padStart(2, '0')}:${staminaFullDate.getMinutes().toString().padStart(2, '0')}`;
            
            // 只有在目前體力不到 120 的情況下才顯示回滿建議
            if (arrivalStaminaValue < 120) {
                showStaminaTip = true;
            }
        }
    }

    // 4. 計算主要出發時間
    let departureDate = new Date(siegeDate.getTime() - finalMinutesNeeded * 60000);
    const depHours = departureDate.getHours().toString().padStart(2, '0');
    const depMinutes = departureDate.getMinutes().toString().padStart(2, '0');
    
    // 5. 顯示結果
    document.getElementById('recoveryDisplay').innerText = finalMinutesNeeded;
    document.getElementById('departureDisplay').innerText = `${depHours}:${depMinutes}`;
    
    // 到達體力顯示
    const arrivalBox = document.getElementById('arrivalStaminaInfo');
    if (showArrivalStamina) {
        document.getElementById('arrivalStaminaDisplay').innerText = arrivalStaminaValue;
        arrivalBox.style.display = 'block';
    } else {
        arrivalBox.style.display = 'none';
    }

    // 回滿建議顯示
    const tipBox = document.getElementById('staminaTip');
    if (showStaminaTip) {
        document.getElementById('staminaTipText').innerText = `💡 如要回滿體力建議 ${staminaFullDepartureTime} 出發`;
        tipBox.style.display = 'block';
    } else {
        tipBox.style.display = 'none';
    }
    
    const resultBox = document.getElementById('result');
    resultBox.style.display = 'block';
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'end' });
}