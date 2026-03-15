(function() {
    // *****************************************************
    //                 СПИСОК СТРАН (16 штук)
    // *****************************************************
    const countries = [
        "Россия", "Украина", "Беларусь", "Казахстан",
        "Литва", "Польша", "Израиль", "Армения",
        "Узбекистан", "Таджикистан", "Грузия", "Кыргызстан",
        "Туркменистан", "Молдова", "Азербайджан"
    ];

    // ⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇
    // ⚡  МЕСТО ДЛЯ ТВОИХ ФОТО (ФЛАГИ) — вставь ссылки ниже  ⚡
    // ⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇
    const flagImages = [
        "purple_concrete_powder.jpg",      // Россия
        "light_blue_concrete_powder.jpg",     // Украина
        "red_concrete_powder.jpg",    // Беларусь
        "orange_concrete_powder.jpg",   // Казахстан
        "red_sand.jpg",        // Литва
        "lime_concrete_powder.jpg",       // Польша
        "green_concrete_powder.jpg",      // Израиль
        "white_concrete_powder.jpg",      // Армения
        "black_concrete_powder.jpg",  // Узбекистан
        "cyan_concrete_powder.jpg", // Таджикистан
        "pink_concrete_powder.jpg",       // Грузия
        "gray_concrete_powder.jpg",  // Кыргызстан
        "blue_concrete_powder.jpg",// Туркменистан
        "yellow_concrete_powder.jpg",      // Молдова
        "sand.jpg"  // Азербайджан
    ];

    // *****************************************************
    //               ДАННЫЕ ИГРЫ
    // *****************************************************
    let countryData = countries.map((name, i) => ({
        name: name,
        score: 0,
        wins: 0,
        flag: flagImages[i]
    }));

    // Таймер
    let timeLeft = 300;
    let timerInterval = null;
    let timerActive = false;
    let timerPaused = false;

    // Позиции шариков
    const centerX = 340, centerY = 340;
    const maxDist = centerX - 45;
    let ballPos = countries.map(() => {
        let angle = Math.random() * 2 * Math.PI;
        let dist = Math.random() * (maxDist * 0.8);
        return {
            x: centerX + Math.cos(angle) * dist,
            y: centerY + Math.sin(angle) * dist,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5
        };
    });

    // Элементы DOM
    const bigCircle = document.getElementById('bigCircle');
    const countryListDiv = document.getElementById('countryList');
    const medalTopDiv = document.getElementById('medalTop');
    const winTopDiv = document.getElementById('winTop');
    const timerDisplay = document.getElementById('timerDisplay');

    // ===== ФУНКЦИИ =====
    function renderAll() {
        renderCountryButtons();
        renderBalls();
        renderMedalAndWins();
    }

    function renderCountryButtons() {
        let html = '';
        countryData.forEach((c, idx) => {
            html += `<div class="country-item">
                <div class="mini-flag" style="background-image: url('${c.flag}');"></div>
                <span>${c.name}</span>
                <div class="point-btns">
                    <button data-idx="${idx}" data-points="1" id="${c.name}_1">1</button>
                    <button data-idx="${idx}" data-points="10" id="${c.name}_10">10</button>
                    <button data-idx="${idx}" data-points="30" id="${c.name}_30">30</button>
                    <button data-idx="${idx}" data-points="100" id="${c.name}_100">100</button>
                    <button data-idx="${idx}" data-points="500" id="${c.name}_500">500</button>
                    <button data-idx="${idx}" data-points="1000" id="${c.name}_1000">1k</button>
                    <button data-idx="${idx}" data-points="5000" id="${c.name}_5000">5k</button>
                </div>
            </div>`;
        });
        countryListDiv.innerHTML = html;
    }

    function renderBalls() {
        let maxScore = -1;
        let leaderIndex = -1;
        countryData.forEach((c, i) => {
            if (c.score > maxScore) {
                maxScore = c.score;
                leaderIndex = i;
            }
        });
        
        let ballsHtml = '';
        countryData.forEach((c, i) => {
            let pos = ballPos[i];
            let scale = 1 + Math.min(c.score / 2000, 1.4);
            let size = 70 * scale;
            let left = pos.x - size/2;
            let top = pos.y - size/2;
            
            let leaderClass = (i === leaderIndex && c.score > 0) ? ' leader-ball' : '';
            
            ballsHtml += `<div class="country-ball${leaderClass}" style="left: ${left}px; top: ${top}px; width: ${size}px; height: ${size}px; background-image: url('${c.flag}');"></div>`;
            ballsHtml += `<div class="ball-label" style="left: ${pos.x}px; top: ${pos.y + size/2 + 5}px;"><span>${c.name}</span> <span class="score-num">${c.score}</span></div>`;
        });
        bigCircle.innerHTML = `<div class="center-logo">MONSTER GG</div>` + ballsHtml;
    }

    function renderMedalAndWins() {
        let sortedScore = [...countryData].sort((a,b) => b.score - a.score);
        let medalsHtml = '';
        let medalIcons = ['🥇', '🥈', '🥉', '⭐'];
        sortedScore.slice(0,4).forEach((c, idx) => {
            let medalClass = idx === 0 ? 'gold' : idx === 1 ? 'silver' : idx === 2 ? 'bronze' : '';
            medalsHtml += `<div class="medal-item ${medalClass}">
                <div class="medal-icon">${medalIcons[idx]}</div>
                <div style="flex:1;">${c.name}</div>
                <div style="font-weight:800;">${c.score}</div>
            </div>`;
        });
        medalTopDiv.innerHTML = medalsHtml;

        let sortedWins = [...countryData].sort((a,b) => b.wins - a.wins);
        let winsHtml = '';
        sortedWins.forEach(c => {
            winsHtml += `<div class="win-row"><span>${c.name}</span> <span class="win-count">${c.wins}</span></div>`;
        });
        winTopDiv.innerHTML = winsHtml;
    }

    function animate() {
        ballPos.forEach((pos, idx) => {
            pos.x += pos.vx;
            pos.y += pos.vy;

            let dx = pos.x - centerX;
            let dy = pos.y - centerY;
            let dist = Math.sqrt(dx*dx + dy*dy);
            if (dist > maxDist) {
                let angle = Math.atan2(dy, dx);
                pos.x = centerX + Math.cos(angle) * maxDist;
                pos.y = centerY + Math.sin(angle) * maxDist;
                let nx = Math.cos(angle), ny = Math.sin(angle);
                let vDotN = pos.vx * nx + pos.vy * ny;
                if (vDotN > 0) {
                    pos.vx -= 1.8 * vDotN * nx;
                    pos.vy -= 1.8 * vDotN * ny;
                }
            }
            let sp = Math.hypot(pos.vx, pos.vy);
            if (sp > 1.0) {
                pos.vx *= 0.98;
                pos.vy *= 0.98;
            }
        });
        renderBalls();
        requestAnimationFrame(animate);
    }

    function updateTimerDisplay() {
        let m = Math.floor(timeLeft / 60);
        let s = timeLeft % 60;
        timerDisplay.textContent = `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
    }

    function checkWinOnTimerEnd() {
        if (timeLeft <= 0) {
            timeLeft = 0;
            updateTimerDisplay();
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
                timerActive = false;
            }
            let sorted = [...countryData].sort((a,b) => b.score - a.score);
            if (sorted.length && sorted[0].score > 0) {
                sorted[0].wins += 1;
            }
            renderAll();
            return true;
        }
        return false;
    }

    function tick() {
        if (!timerActive || timerPaused) return;
        timeLeft -= 1;
        updateTimerDisplay();
        checkWinOnTimerEnd();
    }

    // ===== СОБЫТИЯ =====
    document.getElementById('startTimer').addEventListener('click', ()=>{
        if (timeLeft <= 0) timeLeft = 300;
        if (!timerActive) {
            timerActive = true;
            timerPaused = false;
            if (timerInterval) clearInterval(timerInterval);
            timerInterval = setInterval(tick, 1000);
        } else if (timerPaused) {
            timerPaused = false;
        }
    });
    
    document.getElementById('pauseTimer').addEventListener('click', ()=>{
        if (timerActive) timerPaused = true;
    });
    
    document.getElementById('resetTimer').addEventListener('click', ()=>{
        timeLeft = 300;
        updateTimerDisplay();
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = null;
        timerActive = false;
        timerPaused = false;
    });
    
    function addSeconds(sec) {
        timeLeft = Math.min(3600, Math.max(0, timeLeft + sec));
        updateTimerDisplay();
        checkWinOnTimerEnd();
    }
    
    document.getElementById('add30').addEventListener('click', ()=> addSeconds(30));
    document.getElementById('sub30').addEventListener('click', ()=> addSeconds(-30));
    document.getElementById('add60').addEventListener('click', ()=> addSeconds(60));
    document.getElementById('sub60').addEventListener('click', ()=> addSeconds(-60));

    countryListDiv.addEventListener('click', (e) => {
        let btn = e.target.closest('button');
        if (!btn || !btn.dataset.idx) return;
        let idx = +btn.dataset.idx;
        let pts = +btn.dataset.points;
        countryData[idx].score += pts;
        renderAll();
    });

    document.getElementById('resetGame').addEventListener('click', ()=>{
        countryData.forEach(c => { c.score = 0; c.wins = 0; });
        ballPos.forEach(p => {
            let angle = Math.random() * 2 * Math.PI;
            let dist = Math.random() * (maxDist * 0.8);
            p.x = centerX + Math.cos(angle) * dist;
            p.y = centerY + Math.sin(angle) * dist;
            p.vx = (Math.random() - 0.5) * 0.5;
            p.vy = (Math.random() - 0.5) * 0.5;
        });
        renderAll();
    });
    
    document.getElementById('resetWinsBtn').addEventListener('click', ()=>{
        countryData.forEach(c => { c.wins = 0; });
        renderAll();
    });

    // СТАРТ
    updateTimerDisplay();
    renderAll();
    animate();
})();