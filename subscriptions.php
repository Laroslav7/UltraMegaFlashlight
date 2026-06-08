<?php
$plans = [
    ['Free', '0₽', ['1% яркости от честности', 'Доступ к обычному пикселю', 'Реклама каждые 3 вдоха', 'Фонарик смотрит на вас с осуждением']],
    ['Plus', '99₽/мс', ['+500% яркости', 'Один секретный пиксель', 'Приоритетное освещение ковра', 'Антикомариный режим настроения']],
    ['Max', '499₽/мс', ['Ускорение света на 2 чайника', 'Защита от вампиров Lite', 'RGB в душе', 'Фейковый сертификат NASA']],
    ['Ultra', '999₽/мс', ['Светит в соседнюю вкладку', 'Сканер ауры холодильника', 'VIP-очередь фотонов', 'Скидка на невидимый лазер']],
    ['UltraMega', '1999₽/мс', ['Поддержка межгалактических фонариков', 'Режим «Солнце, но громче»', 'Доступ к пикселю директора', 'Световой будильник для Марса']],
    ['UltraMega Pro', '4999₽/мс', ['Освещение параллельных вселенных', 'Премиальная тень', 'Фонарик пишет мотивационные угрозы', 'Встроенный детектор шаурмы Pro']],
    ['UltraMega Infinity', '∞₽/мс', ['Возможность подсветить будущее', 'Неограниченные люмены в теории', 'Квантовая кнопка «вкл/выкл/оба»', 'Страховка от темноты прошлого']],
    ['UltraMega Galactic', '1 астероид/день', ['Галактический роуминг света', 'Служба поддержки на языке пульсаров', 'Лазер «мирный, но подозрительный»', 'Майнинг FlashCoin в созвездии Рыб']],
    ['UltraMega Universal', '1 вселенная/год', ['Освещение всех комнат, включая несуществующие', 'Синхронизация с тостером судьбы', 'Секретный пиксель получает секретный пиксель', 'Ремонт реальности по пятницам']],
    ['UltraMega God Edition', 'душа лампочки', ['Админка фотонов', 'Создание утра одним кликом', 'Бессмертие батарейки', 'Официальный титул Верховного Магистра Фонариков']],
];
?>
<!doctype html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Подписки UltraMegaFlashlight™</title>
    <link rel="stylesheet" href="assets/styles.css">
</head>
<body class="subscription-body">
    <header class="hero small-hero">
        <marquee scrollamount="20">💳 ФЕЙКОВЫЕ ПЛАТЕЖИ · НАСТОЯЩАЯ ДРАМА · ДЕНЬГИ УСПЕШНО СПИСАНЫ (понарошку) 💳</marquee>
        <nav class="main-nav"><a href="index.php">🏠 Назад к фонарику</a><a href="#plans">Тарифы</a><a href="#payment">Оплата</a></nav>
        <h1 class="glitter">Подписки UltraMegaFlashlight™</h1>
        <p class="subtitle">Чем дороже тариф, тем сильнее сайт притворяется, что он полезен.</p>
    </header>

    <main>
        <section id="plans" class="plans-grid">
            <?php foreach ($plans as $index => $plan): ?>
                <article class="plan-card <?= $index === 9 ? 'god-plan' : '' ?>">
                    <h2><?= htmlspecialchars($plan[0], ENT_QUOTES, 'UTF-8') ?></h2>
                    <div class="price"><?= htmlspecialchars($plan[1], ENT_QUOTES, 'UTF-8') ?></div>
                    <ul>
                        <?php foreach ($plan[2] as $feature): ?><li><?= htmlspecialchars($feature, ENT_QUOTES, 'UTF-8') ?></li><?php endforeach; ?>
                    </ul>
                    <button class="buy-button" data-plan="<?= htmlspecialchars($plan[0], ENT_QUOTES, 'UTF-8') ?>">Купить <?= htmlspecialchars($plan[0], ENT_QUOTES, 'UTF-8') ?></button>
                </article>
            <?php endforeach; ?>
        </section>

        <section id="payment" class="panel payment-panel hidden">
            <h2>🏦 Сверхсерьёзная форма оплаты</h2>
            <p>Выбран тариф: <b id="selectedPlan">?</b>. Все поля проверяются древним скриптом доверия.</p>
            <form id="paymentForm">
                <label>Имя владельца света<input required name="name" placeholder="Иван Фотонов"></label>
                <label>Номер карты<input required name="card" maxlength="19" placeholder="4242 4242 4242 4242"></label>
                <label>Срок действия<input required name="expiry" placeholder="13/37"></label>
                <label>CVV<input required name="cvv" maxlength="3" placeholder="404"></label>
                <label>Секретный пиксель<input name="pixel" placeholder="оставьте пустым, если вы смертный"></label>
                <button class="mega-button" type="submit">Оплатить светом</button>
            </form>
            <div id="paymentResult" class="payment-result hidden">Поздравляем! Деньги успешно  списаны.</div>
        </section>
    </main>

    <script src="assets/app.js"></script>
</body>
</html>
