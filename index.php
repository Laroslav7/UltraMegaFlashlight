<?php
$counterFile = __DIR__ . '/data/counter.txt';
if (!is_dir(__DIR__ . '/data')) {
    mkdir(__DIR__ . '/data', 0775, true);
}
$count = 13371337;
if (file_exists($counterFile)) {
    $count = (int) trim((string) file_get_contents($counterFile));
}
$count++;
file_put_contents($counterFile, (string) $count, LOCK_EX);
$awards = [
    'Золотой пиксель 2007', 'Лучший фонарик для холодильника', 'Награда IE6 Compatible', 'Серебряная лампочка',
    'Платиновая кнопка SOS', 'Кубок анти-вампиров', 'Медаль RGB Gaming', 'Орден секретного пикселя',
    'Нобелевка по бесполезности', 'Гран-при марсианского света', 'Премия «Мигает значит работает»', 'Знак качества 404'
];
$news = [
    'Учёные доказали: UltraMegaFlashlight™ светит даже когда выключен.',
    'FlashCoin вырос на 9000% после того, как кто-то нажал «Сделать всё хуже».',
    'В форуме фонариков найден спор: красный лазер вкуснее зелёного?',
    'Администратор Светозар онлайн и делает вид, что помогает.',
];
?>
<!doctype html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>UltraMegaFlashlight™ — ультимативный онлайн фонарик</title>
    <meta name="description" content="Самый абсурдный онлайн-фонарик в истории интернета: камера, лазер, SOS, RGB, FlashCoin, форум, майнер и 100+ бесполезных функций.">
    <link rel="stylesheet" href="assets/styles.css">
</head>
<body class="void-mode">
    <div id="sunScreen" class="sun-screen" aria-hidden="true"></div>
    <div id="laserBeam" class="laser-beam" aria-hidden="true"></div>
    <div id="confettiField" class="confetti-field" aria-hidden="true"></div>
    <audio id="anthem" loop preload="auto"></audio>

    <header class="hero marquee-border">
        <div class="top-ribbon">
            <marquee behavior="alternate" scrollamount="18">🔥 BEST VIEWED IN INTERNET EXPLORER 6 🔥 СКАЧАЙТЕ 47 TOOLBAR'ОВ ДЛЯ МАКСИМАЛЬНОЙ ЯРКОСТИ 🔥</marquee>
        </div>
        <nav class="main-nav">
            <a href="index.php">🏠 Главная</a>
            <a href="subscriptions.php">💳 Подписки</a>
            <a href="#flashlight">🔦 Фонарик</a>
            <a href="#camera">📹 Камера</a>
            <a href="#madness">🧪 100+ функций</a>
            <a href="#flashcoin">🪙 FlashCoin</a>
        </nav>
        <div class="hero-grid">
            <div>
                <p class="blink danger">⚠️ ВНИМАНИЕ: может осветить вашу карму ⚠️</p>
                <h1 class="glitter">UltraMegaFlashlight™</h1>
                <p class="subtitle">Самый абсурдный, перегруженный, кринжовый и бесполезно-функциональный онлайн-фонарик во вселенной.</p>
                <div class="visitor-counter" aria-label="Счётчик посетителей">
                    <?php foreach (str_split(str_pad((string) $count, 10, '0', STR_PAD_LEFT)) as $digit): ?>
                        <span><?= htmlspecialchars($digit, ENT_QUOTES, 'UTF-8') ?></span>
                    <?php endforeach; ?>
                </div>
                <button class="mega-button" data-action="toggleLight">🔦 ВКЛЮЧИТЬ НЕВЕРОЯТНЫЙ СВЕТ</button>
                <button class="mega-button toxic" data-action="developerLottery">🎲 0.1% SECRET MODE</button>
            </div>
            <div class="gif-wall" aria-label="Стена анимированных гифок">
                <div class="gif fire">🔥</div><div class="gif lightning">⚡</div><div class="gif star">🌟</div><div class="gif alien">👽</div>
                <div class="gif rocket">🚀</div><div class="gif police">🚨</div><div class="gif cat">🐈</div><div class="gif disco">🪩</div>
                <div class="award-stack">
                    <?php for ($i = 0; $i < 36; $i++): ?>
                        <span class="award">🏆 <?= htmlspecialchars($awards[$i % count($awards)], ENT_QUOTES, 'UTF-8') ?> #<?= $i + 1 ?></span>
                    <?php endfor; ?>
                    <span class="award counter-award">+9963 скрытые награды сайта загружаются через dial-up...</span>
                </div>
            </div>
        </div>
    </header>

    <main>
        <section id="flashlight" class="panel extreme-panel">
            <h2>🔦 Основной фонарик, который пытается заменить всё</h2>
            <div class="control-grid">
                <button data-action="toggleTorch">📱 Вспышка телефона</button>
                <button data-action="toggleLight">🖥️ Белый экран на ПК</button>
                <button data-action="sos">🆘 SOS</button>
                <button data-action="strobe">⚡ Стробоскоп</button>
                <button data-action="police">🚓 Полицейская мигалка</button>
                <button data-action="disco">🪩 Дискотека</button>
                <button data-action="sun">☀️ Режим «Солнце»</button>
                <button data-action="nuclear">☢️ Ядерное освещение</button>
            </div>
            <label class="range-label">Яркость реальности: <output id="brightnessValue">100</output>%
                <input id="brightness" type="range" min="1" max="9000" value="100">
            </label>
            <div class="status-board">
                <div>Статус фотонов: <strong id="photonStatus">растеряны</strong></div>
                <div>Люмены: <strong id="lumens">∞</strong></div>
                <div>Комната освещена на: <strong id="roomPriority">42%</strong></div>
            </div>
        </section>

        <section class="panel rainbow-box">
            <h2>🌈 Цветной фонарик / RGB Gaming / случайные цвета 100 раз в секунду</h2>
            <input id="colorPicker" type="color" value="#00ffff" aria-label="Выбор цвета фонарика">
            <div class="control-grid">
                <button data-action="applyColor">🎨 Любой цвет</button>
                <button data-action="rainbow">🌈 Радужный режим</button>
                <button data-action="random100">🎰 100 цветов/сек</button>
                <button data-action="rgbGaming">🕹️ RGB Gaming</button>
            </div>
        </section>

        <section class="panel laser-lab">
            <h2>🔴 Лазерный отдел имени кнопки «Не нажимать»</h2>
            <div class="control-grid">
                <button data-action="laserRed">Красный лазер</button>
                <button data-action="laserGreen">Зелёный лазер</button>
                <button data-action="laserBlue">Синий лазер</button>
                <button data-action="laserPurple">Фиолетовый лазер</button>
                <button data-action="militaryLaser">Военный лазер 9000</button>
                <button class="danger-button" data-action="destroyMoon">🌕 УНИЧТОЖИТЬ ЛУНУ</button>
            </div>
            <p id="moonStatus" class="terminal">Луна: целая, слегка нервничает.</p>
        </section>

        <section id="camera" class="panel camera-deck">
            <h2>📹 Камера, зеркало, селфи и фейковый детектор пришельцев</h2>
            <div class="camera-layout">
                <div>
                    <video id="cameraView" autoplay playsinline muted></video>
                    <canvas id="snapshotCanvas" width="640" height="360"></canvas>
                </div>
                <div class="control-grid vertical">
                    <button data-action="startCamera">📷 Доступ к камере</button>
                    <button data-action="takePhoto">🖼️ Фото</button>
                    <button data-action="recordVideo">⏺️ Видео</button>
                    <button data-action="selfie">🤳 Селфи режим</button>
                    <button data-action="mirror">🪞 Зеркало</button>
                    <button data-action="alienScan">👽 Детектор пришельцев</button>
                    <button data-action="nightVision">🟢 Ночное зрение</button>
                    <button data-action="thermal">🔥 Тепловизор (фейк)</button>
                    <button data-action="threatScan">🎯 Сканирование угроз</button>
                </div>
            </div>
            <div id="hud" class="hud hidden">HUD: НАТОЧИТЬ ФОТОНЫ · УГРОЗЫ: <span id="threatLevel">0</span>% · ПРИШЕЛЬЦЫ: <span id="alienCount">?</span></div>
        </section>

        <section id="madness" class="panel madness-panel">
            <h2>🧪 Минимум 100 дополнительных безумных функций</h2>
            <p>Каждая кнопка делает что-то «важное»: мигает, врёт, считает, создаёт абсурдный отчёт или ломает чувство реальности.</p>
            <div id="madnessGrid" class="madness-grid"></div>
        </section>

        <section class="panel support-zone">
            <h2>🧑‍💼 Фейковая поддержка, обновления, рекорды, новости, форум и соцсеть фонариков</h2>
            <div class="support-grid">
                <div class="chat-box">
                    <div class="online-admin">● Администратор Светозар онлайн</div>
                    <div id="chatLog" class="chat-log"><p><b>Светозар:</b> Здравствуйте! Я уже ничего не понимаю, но готов помочь.</p></div>
                    <input id="chatInput" placeholder="Спросите фонарик о смысле света...">
                    <button data-action="sendChat">Отправить</button>
                </div>
                <div class="updates">
                    <h3>Фейковая загрузка обновлений</h3>
                    <div class="progress"><span id="updateBar"></span></div>
                    <p id="updateText">Готовим патч v∞.0...</p>
                    <p>Автообновление каждые 5 секунд: <b id="updateTick">0</b></p>
                </div>
                <div class="records">
                    <h3>🏁 Мировые рекорды по включению фонарика</h3>
                    <table>
                        <tr><th>Место</th><th>Герой</th><th>Время</th></tr>
                        <tr><td>1</td><td>Кибер-Бабушка</td><td>0.0001 сек</td></tr>
                        <tr><td>2</td><td>Кот Фотон</td><td>мяу</td></tr>
                        <tr><td>3</td><td>Вы (почти)</td><td>сейчас</td></tr>
                    </table>
                </div>
                <div class="news">
                    <h3>📰 Новости фонариков</h3>
                    <?php foreach ($news as $item): ?><p>🗞️ <?= htmlspecialchars($item, ENT_QUOTES, 'UTF-8') ?></p><?php endforeach; ?>
                </div>
                <div class="forum">
                    <h3>💬 Форум фонариков</h3>
                    <p><b>LightLord:</b> Как включить темноту?</p>
                    <p><b>RGB_Дед:</b> Нужен драйвер для свечки.</p>
                    <p><b>404_Lumen:</b> У меня фонарик майнит борщ.</p>
                </div>
                <div class="social">
                    <h3>📱 Социальная сеть фонариков</h3>
                    <p>Сегодня 18 442 фонарика поставили лайк вашему пикселю.</p>
                    <button data-action="postLight">Опубликовать свет</button>
                </div>
            </div>
        </section>

        <section id="flashcoin" class="panel coin-zone">
            <h2>🪙 FlashCoin: криптовалюта, майнер, курс и биржа</h2>
            <div class="coin-grid">
                <div class="coin-card"><span id="flashCoinRate">1 FLC = 0.0000001 лампочки</span><button data-action="refreshCoin">Обновить курс</button></div>
                <div class="coin-card"><span>Майнер FlashCoin</span><button data-action="mineCoin">⛏️ Майнить свет</button><b id="coinBalance">0 FLC</b></div>
                <div class="coin-card"><span>Биржа FlashCoin</span><button data-action="tradeCoin">Купить дорого / продать дёшево</button></div>
            </div>
        </section>
    </main>

    <aside id="premiumPopup" class="premium-popup hidden" role="dialog" aria-modal="false">
        <button class="close-popup" data-action="closePopup">×</button>
        <h2>💎 UltraMegaFlashlight Plus Max Ultra Premium Deluxe Edition</h2>
        <p>Ваша комната недостаточно монетизирована. Срочно купите свет будущего!</p>
        <a class="mega-button" href="subscriptions.php">Купить бессмысленно дорого</a>
    </aside>

    <footer class="footer">
        <marquee scrollamount="12">© 2007–<?= date('Y') ?> UltraMegaFlashlight™ · Сайт не заменяет врача, электрика, солнце, луну, холодильник, совесть и здравый смысл.</marquee>
    </footer>

    <script src="assets/app.js"></script>
</body>
</html>
