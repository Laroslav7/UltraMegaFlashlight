const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const state = {
    intervals: new Map(),
    cameraStream: null,
    mediaRecorder: null,
    chunks: [],
    torchTrack: null,
    coins: 0,
    updateTick: 0,
};

const madnessFeatures = [
    'Детектор котов', 'Детектор собак', 'Детектор шаурмы', 'Детектор бабушкиных пирожков', 'Детектор Wi‑Fi настроения',
    'Детектор мемов', 'Детектор удачи', 'Индикатор уровня крутости', 'Сканер ауры', 'Измеритель мощности холодильника',
    'Симулятор запуска ракеты', 'Сделать всё лучше', 'Сделать всё хуже', 'Мотивационная цитата от фонарика', 'ИИ фонарик',
    'GPT-фонарик', 'Детектор багов', 'Создатель багов', 'Режим программиста', 'Режим хакера', 'Режим суперзлодея',
    'Взломать матрицу', 'Починить вселенную', 'Ускорить интернет', 'Квантовый фонарик', 'Блокчейн фонарик',
    'Web3 фонарик', 'NFT фонарик', 'AI Powered Flashlight™', 'AGI Powered Flashlight™', 'Quantum AI Blockchain Neural Flashlight™',
    'Сканер носков', 'Калибратор борща', 'Предсказатель погоды в шкафу', 'Оптимизатор бутерброда', 'Радар потерянных крышек',
    'Антивирус для лампочки', 'Генератор случайной важности', 'Проверка кармы пикселя', 'Стабилизатор понедельника', 'Детектор соседского перфоратора',
    'Счётчик невидимых мух', 'Симулятор очереди в МФЦ', 'Усилитель драматизма', 'Понижатель здравого смысла', 'Режим офисного ниндзя',
    'Фильтр грустного огурца', 'Сканер секретных дверей', 'Оценка пафоса', 'Детектор ламповой лампы', 'Компилятор счастья',
    'Декомпилятор грусти', 'Синхронизатор тапочек', 'Генератор босса финального уровня', 'Кнопка «почти готово»', 'Кнопка «ещё пять минут»',
    'Световой переводчик с котячьего', 'Режим свидания с роутером', 'Проверка чакр клавиатуры', 'Сканер наличия печенек', 'Калькулятор бессмысленности',
    'Ультра-пылесос фотонов', 'Автотюнер крика', 'Режим космического лифта', 'Стабилизатор мемного поля', 'Детектор токсичных пикселей',
    'Ускоритель загрузки загрузки', 'Режим «я дизайнер»', 'Режим «я продакшн»', 'Симулятор дедлайна', 'Сканер багов в реальности',
    'Генератор чёрной пятницы', 'Подсветка внутреннего ребёнка', 'Проверка совместимости с чайником', 'Световой VPN', 'Фонарный DNS',
    'Оптимизация FPS лампы', 'Детектор грустных растений', 'Сканер невыпитого кофе', 'Конвертер люменов в лайки', 'Режим «бабушка одобряет»',
    'Световой firewall', 'Кнопка «не паниковать»', 'Паниковать красиво', 'Случайный апгрейд тостера', 'Проверка статуса Луны',
    'Зарядка батарейки силой мысли', 'Подсветить прошлое', 'Подсветить будущее', 'Подсветить параллельный носок', 'Сканер межгалактических скидок',
    'Симулятор налоговой проверки фотонов', 'Генератор псевдонаучного отчёта', 'Детектор скучных совещаний', 'Режим «кот на клавиатуре»', 'Магнит для лайков',
    'Антигравитационный фонарик', 'Режим ретро-модема', 'Сканер секретного пикселя', 'Оракул батарейки', 'Звуковой маяк для пиццы',
    'Симулятор обновления Windows 2077', 'Режим невидимого света', 'Проверить, включён ли выключатель', 'Световой будильник для Марса', 'Метроном хаоса',
    'Режим «сделать вид, что работает»', 'Генератор багрепортов', 'Детектор начальника рядом', 'Подсветка зарплаты', 'Кнопка «вернуть 2007»',
    'Режим телепорта лампочки', 'Сканер эзотерического HTML', 'Фонарик для антиматерии', 'Детектор хороших идей', 'Уничтожитель хороших идей',
    'Режим «очень серьёзный SaaS»', 'Генератор KPI свечения', 'Световой CRM', 'Фонарный ERP', 'Бустер синергии',
    'Космический компас', 'Сканер аномалий в супе', 'Автоподбор кринжа', 'Режим «финальный финал v2»', 'Проверить пульс интернета'
];

const absurdResults = [
    'обнаружено 9000 люменов уверенности',
    'ничего не найдено, но отчёт уже отправлен начальству',
    'успешно притворилось полезным',
    'реальность обновлена на 3%',
    'секретный пиксель моргнул вам в ответ',
    'чайник получил повышение',
    'вселенная сказала: «потом»',
    'уровень кринжа превысил ГОСТ-2007',
    'пахнет шаурмой и enterprise-архитектурой',
    'кот подтвердил: мяу'
];

const actions = {
    toggleLight() {
        stopVisualLoops();
        const sun = $('#sunScreen');
        sun.className = 'sun-screen active';
        document.documentElement.style.setProperty('--flash-color', '#fff');
        logPhoton('Белый экран включён. Монитор теперь думает, что он Солнце.');
    },
    async toggleTorch() {
        try {
            if (!state.cameraStream) await actions.startCamera();
            const track = state.cameraStream?.getVideoTracks()[0];
            await track?.applyConstraints({ advanced: [{ torch: true }] });
            state.torchTrack = track;
            logPhoton('Вспышка телефона включена, если браузер не испугался Web API.');
        } catch (error) {
            logPhoton('Браузер отказался включать вспышку, поэтому включаем белый экран.');
            actions.toggleLight();
        }
    },
    sos() {
        blinkPattern([200,200,200,500,500,500,200,200,200], '#fff');
        logPhoton('SOS отправлен ближайшим лампочкам.');
    },
    strobe() { setMode('strobe', 'Стробоскоп включён. Осторожно: свет делает вид, что он барабанщик.'); },
    police() { setMode('police', 'Полицейская мигалка включена. Ваш браузер задержан за яркость.'); },
    disco() { setMode('disco', 'Дискотека активна. Танцуют даже CSS-переменные.'); playAnthem(); },
    sun() {
        stopVisualLoops();
        const sun = $('#sunScreen');
        sun.className = 'sun-screen active';
        document.documentElement.style.setProperty('--flash-color', '#fff7a8');
        document.documentElement.style.setProperty('--flash-brightness', 9);
        logPhoton('Режим «Солнце» активирован. Нанесите SPF 9000 на монитор.');
    },
    nuclear() { setMode('disco', 'Ядерное освещение включено. Гриб нарисован исключительно воображением.'); shake(1200); },
    applyColor() {
        stopVisualLoops();
        $('#sunScreen').className = 'sun-screen active';
        document.documentElement.style.setProperty('--flash-color', $('#colorPicker')?.value || '#00ffff');
        logPhoton('Цвет применён. Теперь это дизайнерский фонарик.');
    },
    rainbow() { setMode('rainbow', 'Радужный режим включён. Единорог одобряет.'); },
    random100() {
        stopVisualLoops();
        $('#sunScreen').className = 'sun-screen active';
        state.intervals.set('random100', setInterval(() => {
            document.documentElement.style.setProperty('--flash-color', randomColor());
        }, 10));
        logPhoton('100 случайных цветов в секунду: ваш GPU делает глубокий вдох.');
    },
    rgbGaming() { setMode('rgb', 'RGB Gaming включён. FPS света увеличен на 0.'); },
    laserRed() { laser('#ff0000', 'Красный лазер щекочет горизонт.'); },
    laserGreen() { laser('#00ff00', 'Зелёный лазер просит драйвер видеокарты.'); },
    laserBlue() { laser('#0088ff', 'Синий лазер загрузил грусть Windows XP.'); },
    laserPurple() { laser('#bb00ff', 'Фиолетовый лазер стал главным героем аниме.'); },
    militaryLaser() { laser('#fff', 'Военный лазер 9000 активирован: цель — пафос.'); shake(900); },
    destroyMoon() {
        $('#moonStatus').textContent = 'Луна: уничтожена в PowerPoint. Реальная Луна не пострадала.';
        laser('#ffd700', 'Кнопка «Уничтожить Луну» нажата. Юристы фонарика нервничают.');
    },
    async startCamera() {
        if (!navigator.mediaDevices?.getUserMedia) {
            logPhoton('Камера недоступна: браузер слишком ретро даже для IE6-шутки.');
            return null;
        }
        try {
            state.cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: true });
            $('#cameraView').srcObject = state.cameraStream;
            logPhoton('Камера включена. Пришельцы начали вести себя естественно.');
            return state.cameraStream;
        } catch (error) {
            logPhoton('Камера отказалась работать. Фейковый детектор пришельцев продолжает выглядеть уверенно.');
            alert('Камера не включилась: разрешение не выдано или устройство занято фотонами.');
            return null;
        }
    },
    takePhoto() {
        const video = $('#cameraView');
        const canvas = $('#snapshotCanvas');
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.style.display = 'block';
        logPhoton('Фото сделано. Оно уже выглядит как улика.');
    },
    recordVideo() {
        if (!state.cameraStream) return logPhoton('Сначала включите камеру, режиссёр света.');
        if (state.mediaRecorder?.state === 'recording') {
            state.mediaRecorder.stop();
            return;
        }
        state.chunks = [];
        state.mediaRecorder = new MediaRecorder(state.cameraStream);
        state.mediaRecorder.ondataavailable = (event) => state.chunks.push(event.data);
        state.mediaRecorder.onstop = () => {
            const url = URL.createObjectURL(new Blob(state.chunks, { type: 'video/webm' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = 'ultramegaflashlight-evidence.webm';
            link.textContent = '⬇️ Скачать сверхсекретное видео';
            $('.camera-deck').append(link);
        };
        state.mediaRecorder.start();
        logPhoton('Запись видео началась. Голливуд держится за лампочку.');
    },
    selfie() { actions.startCamera().then((stream) => stream && logPhoton('Селфи режим запрошен. Если камера не фронтальная — это концептуально.')); },
    mirror() { $('.camera-deck')?.classList.toggle('mirror'); logPhoton('Зеркало переключено. Истина стала симметричной.'); },
    alienScan() { $('#alienCount').textContent = Math.floor(Math.random() * 12); $('#hud')?.classList.remove('hidden'); logPhoton('Детектор пришельцев нашёл подозрительный пиксель.'); },
    nightVision() { $('.camera-deck')?.classList.toggle('night'); $('#hud')?.classList.remove('hidden'); logPhoton('Ночное зрение включено. Военный HUD врёт уверенно.'); },
    thermal() { $('.camera-deck')?.classList.toggle('thermal'); logPhoton('Тепловизор включён. Это CSS-фильтр, но он держится серьёзно.'); },
    threatScan() {
        $('#hud')?.classList.remove('hidden');
        const level = Math.floor(Math.random() * 101);
        $('#threatLevel').textContent = level;
        logPhoton(`Сканирование угроз: ${level}% опасности, 100% театра.`);
    },
    sendChat() {
        const input = $('#chatInput');
        if (!input?.value.trim()) return;
        const log = $('#chatLog');
        log.insertAdjacentHTML('beforeend', `<p><b>Вы:</b> ${escapeHtml(input.value)}</p><p><b>Светозар:</b> Я передал это главному фотону. Ответ: «${randomItem(absurdResults)}».</p>`);
        input.value = '';
        log.scrollTop = log.scrollHeight;
    },
    postLight() { alert('Ваш свет опубликован. 12 фонариков поставили «ярко».'); },
    refreshCoin() { $('#flashCoinRate').textContent = `1 FLC = ${(Math.random() * 9000).toFixed(7)} лампочки`; },
    mineCoin() { state.coins += Math.floor(Math.random() * 100) + 1; $('#coinBalance').textContent = `${state.coins} FLC`; sparkle(); },
    tradeCoin() { alert('Биржа FlashCoin: вы купили дорого и продали дёшево. Экономика довольна.'); },
    developerLottery() { Math.random() < 0.001 ? activateDeveloperMode() : alert('Не сегодня. Секретный режим сделал вид, что его нет.'); },
    closePopup() { $('#premiumPopup')?.classList.add('hidden'); }
};

function init() {
    initStaticHtmlHelpers();
    buildMadness();
    bindActions();
    initBrightness();
    initPayment();
    bootUpdates();
    bootPremiumAds();
    maybeSecretEasterEgg();
    playAnthem();
}


function initStaticHtmlHelpers() {
    const year = $('#currentYear');
    if (year) year.textContent = String(new Date().getFullYear());
    const counter = $('#visitorCounter');
    if (counter) {
        const seed = Number(counter.dataset.seed || 13371337);
        const next = Number(localStorage.getItem('umfVisitorCounter') || seed) + 1;
        localStorage.setItem('umfVisitorCounter', String(next));
        counter.innerHTML = String(next).padStart(10, '0').split('').map((digit) => `<span>${digit}</span>`).join('');
    }
}

function buildMadness() {
    const grid = $('#madnessGrid');
    if (!grid) return;
    madnessFeatures.forEach((name, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = `${index + 1}. ${name}`;
        button.addEventListener('click', () => runMadness(name, index));
        grid.append(button);
    });
}

function bindActions() {
    document.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action]');
        if (!button) return;
        const action = actions[button.dataset.action];
        if (action) action(button);
    });
}

function initBrightness() {
    const slider = $('#brightness');
    if (!slider) return;
    slider.addEventListener('input', () => {
        $('#brightnessValue').textContent = slider.value;
        document.documentElement.style.setProperty('--flash-brightness', Math.max(1, slider.value / 100));
        $('#roomPriority').textContent = `${Math.min(9999, Math.round(slider.value * 1.37))}%`;
    });
}

function initPayment() {
    $$('.buy-button').forEach((button) => button.addEventListener('click', () => {
        $('#payment')?.classList.remove('hidden');
        $('#selectedPlan').textContent = button.dataset.plan;
        const selectedPlanInput = $('#selectedPlanInput');
        if (selectedPlanInput) selectedPlanInput.value = button.dataset.plan;
        location.hash = 'payment';
    }));
    $('#paymentForm')?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const result = $('#paymentResult');
        result?.classList.remove('hidden');
        if (result) result.textContent = 'Связываемся с PHP-кассой фотонов...';
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });
            const payload = await response.json();
            if (!response.ok || !payload.ok) throw new Error(payload.message || 'PHP-касса внезапно стала серьёзной.');
            if (result) {
                result.innerHTML = `${escapeHtml(payload.message)}<br><small>Платёж ${escapeHtml(payload.paymentId)} · карта ${escapeHtml(payload.maskedCard)} · тариф ${escapeHtml(payload.plan)}</small><br><small>${escapeHtml(payload.note)}</small>`;
            }
            sparkle();
        } catch (error) {
            if (result) result.textContent = `Оплата драматически не прошла: ${error.message}`;
        }
    });
}

function bootUpdates() {
    const bar = $('#updateBar');
    if (!bar) return;
    setInterval(() => {
        state.updateTick++;
        const progress = (state.updateTick * 17) % 101;
        bar.style.width = `${progress}%`;
        $('#updateTick').textContent = state.updateTick;
        $('#updateText').textContent = `Устанавливаем модуль «${randomItem(madnessFeatures)}»... ${progress}%`;
    }, 5000);
}

function bootPremiumAds() {
    setTimeout(() => $('#premiumPopup')?.classList.remove('hidden'), 8000);
    setInterval(() => $('#premiumPopup')?.classList.remove('hidden'), 150000);
}

function maybeSecretEasterEgg() {
    if (Math.random() < 0.001) {
        alert('Вы нашли секретный режим UltraMegaDeveloper.');
        activateDeveloperMode();
    }
}

function activateDeveloperMode() {
    document.body.classList.add('developer-mode');
    setMode('disco', 'Вы — Верховный Магистр Фонариков. Все анимации включены одновременно.');
    playAnthem(true);
    sparkle(120);
    alert('🏆 Сайт объявляет вас Верховным Магистром Фонариков!');
}

function runMadness(name, index) {
    const result = randomItem(absurdResults);
    logPhoton(`${name}: ${result}.`);
    if (index % 7 === 0) sparkle(15);
    if (index % 11 === 0) shake(500);
    if (index % 13 === 0) actions.refreshCoin?.();
    if (/ракеты|интернет|Марса/i.test(name)) rocketAnimation();
    if (/лучше/i.test(name)) document.body.style.filter = 'saturate(2) contrast(1.2)';
    if (/хуже/i.test(name)) document.body.style.filter = 'hue-rotate(130deg) blur(.7px)';
    alert(`${name}\n\nРезультат: ${result}.\nКоэффициент бесполезности: ${Math.floor(Math.random() * 9000) + 1000}%`);
}

function setMode(mode, message) {
    stopVisualLoops();
    const sun = $('#sunScreen');
    sun.className = `sun-screen active ${mode}`;
    logPhoton(message);
}

function stopVisualLoops() {
    state.intervals.forEach((id) => clearInterval(id));
    state.intervals.clear();
    const sun = $('#sunScreen');
    if (sun) sun.className = 'sun-screen';
}

function blinkPattern(pattern, color) {
    stopVisualLoops();
    const sun = $('#sunScreen');
    document.documentElement.style.setProperty('--flash-color', color);
    let index = 0;
    const tick = () => {
        sun.classList.toggle('active');
        const delay = pattern[index % pattern.length];
        index++;
        state.intervals.set('sos', setTimeout(tick, delay));
    };
    tick();
}

function laser(color, message) {
    const beam = $('#laserBeam');
    beam.style.background = color;
    beam.style.boxShadow = `0 0 15px ${color}, 0 0 40px ${color}, 0 0 120px ${color}`;
    beam.classList.remove('active');
    void beam.offsetWidth;
    beam.classList.add('active');
    logPhoton(message);
}

function logPhoton(message) {
    const status = $('#photonStatus');
    if (status) status.textContent = message;
    const lumens = $('#lumens');
    if (lumens) lumens.textContent = `${Math.floor(Math.random() * 999999)} + ∞`;
}

function sparkle(count = 35) {
    const field = $('#confettiField');
    if (!field) return;
    for (let i = 0; i < count; i++) {
        const piece = document.createElement('span');
        piece.textContent = randomItem(['✨', '💡', '🔦', '🏆', '🌈', '🪙', '🔥']);
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.fontSize = `${Math.random() * 2 + 1}rem`;
        piece.style.animationDuration = `${Math.random() * 2 + 1.5}s`;
        field.append(piece);
        setTimeout(() => piece.remove(), 3500);
    }
}

function shake(ms = 700) {
    document.body.classList.add('developer-mode');
    setTimeout(() => document.body.classList.remove('developer-mode'), ms);
}

function rocketAnimation() {
    const rocket = document.createElement('div');
    rocket.textContent = '🚀';
    rocket.style.cssText = 'position:fixed;left:5vw;bottom:0;z-index:30;font-size:5rem;transition:transform 1.6s ease-in, opacity 1.6s;';
    document.body.append(rocket);
    requestAnimationFrame(() => {
        rocket.style.transform = 'translate(80vw,-110vh) rotate(720deg)';
        rocket.style.opacity = '0';
    });
    setTimeout(() => rocket.remove(), 1800);
}

function playAnthem(epic = false) {
    const audio = $('#anthem');
    if (!audio || audio.src) return;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const seconds = epic ? 7 : 3;
    const sampleRate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, sampleRate * seconds, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
        const t = i / sampleRate;
        data[i] = Math.sin(2 * Math.PI * (220 + 220 * Math.sin(t * 8)) * t) * 0.16 + Math.sign(Math.sin(2 * Math.PI * 3 * t)) * 0.04;
    }
    const wav = audioBufferToWav(buffer);
    audio.src = URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }));
    audio.play().catch(() => document.addEventListener('click', () => audio.play(), { once: true }));
}

function audioBufferToWav(buffer) {
    const length = buffer.length * 2 + 44;
    const view = new DataView(new ArrayBuffer(length));
    const write = (offset, string) => [...string].forEach((char, i) => view.setUint8(offset + i, char.charCodeAt(0)));
    write(0, 'RIFF'); view.setUint32(4, length - 8, true); write(8, 'WAVE'); write(12, 'fmt ');
    view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, buffer.sampleRate, true);
    view.setUint32(28, buffer.sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true); write(36, 'data'); view.setUint32(40, length - 44, true);
    const data = buffer.getChannelData(0);
    let offset = 44;
    for (let i = 0; i < data.length; i++, offset += 2) {
        const sample = Math.max(-1, Math.min(1, data[i]));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    }
    return view.buffer;
}

function randomColor() { return `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`; }
function randomItem(items) { return items[Math.floor(Math.random() * items.length)]; }
function escapeHtml(value) { return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char])); }

document.addEventListener('DOMContentLoaded', init);
