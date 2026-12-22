// Pages of wonder-atlas.nazarov.io: the game, the privacy policy and how to delete data. The English texts are kept
// here but not published while the game itself (and so its screenshots) is only in Russian: add 'en' to LANGS.
const fs=require('fs'),path=require('path');
const ROOT=__dirname;
const EMAIL='privacy@wonder-atlas.nazarov.io';
const DEV={ru:'Никита Назаров',en:'Nikita Nazarov'};
const DATE={ru:'22 декабря 2026 года',en:'December 22, 2026'};
const mail=`<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const LANGS=['ru'];
// Google Play Games is named with its gamepad; the name does not break across lines.
const pg=`<span class="pg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 8h9a4.5 4.5 0 0 1 4.3 5.8l-1 3.3a2.6 2.6 0 0 1-4.4 1L14 16.5h-4l-1.4 1.6a2.6 2.6 0 0 1-4.4-1l-1-3.3A4.5 4.5 0 0 1 7.5 8Z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="15.5" cy="12" r=".6"/><circle cx="17.5" cy="13.5" r=".6"/></svg>Google Play Games</span>`;
const T={
 ru:{lang:'ru',other:'en',otherLabel:'English',home:'/',privacy:'/privacy/',del:'/delete/',
  tagline:'Мир открывается по слову',
  about:'Wonder Atlas — игра-кроссворд: собирайте слова из букв круга, открывайте главы и места путешествия. Без рекламы и покупок, играть можно без интернета.',
  policy:'Политика конфиденциальности',deleteTitle:'Как удалить данные',back:'Назад',a11y:'Для слабовидящих',a11yOff:'Обычная версия',shots:['Главный экран: глава путешествия и подарок дня','Кроссворд и круг букв','Главы путешествия'],
  foot:`Разработчик: ${DEV.ru} · ${mail}`},
 en:{lang:'en',other:'ru',otherLabel:'Русский',home:'/en/',privacy:'/en/privacy/',del:'/en/delete/',
  tagline:'The world opens word by word',
  about:'Wonder Atlas is a crossword game: build words from the letters of the wheel and open the chapters and places of a journey. No ads and no purchases; it plays offline.',
  policy:'Privacy Policy',deleteTitle:'How to delete your data',back:'Back',a11y:'Low vision',a11yOff:'Standard view',shots:['Home: a chapter of the journey and the daily gift','The crossword and the letter wheel','The chapters of the journey'],
  foot:`Developer: ${DEV.en} · ${mail}`},
};
const page=(t,{title,description,path:here,body})=>`<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" href="/favicon.png">
${LANGS.length>1?`<link rel="alternate" hreflang="ru" href="https://wonder-atlas.nazarov.io${here.replace(/^\/en/,'')}">
<link rel="alternate" hreflang="en" href="https://wonder-atlas.nazarov.io${here.startsWith('/en')?here:'/en'+here}">
`:''}<script>try{if(localStorage.getItem('wa-a11y')==='1')document.documentElement.classList.add('a11y');}catch(e){}</script>
<link rel="preload" href="/fonts/nunito-${t.lang==='ru'?'cyrillic':'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=${hash('style.css')}">
</head>
<body>
<div class="page">
<header class="top">${here===t.home?'<span class="brand" aria-current="page">':'<a class="brand" href="'+t.home+'">'}<img src="/icon.png" alt="" width="48" height="48"><span>Wonder Atlas</span>${here===t.home?'</span>':'</a>'}<span class="tools"><button type="button" class="a11y-toggle" data-a11y aria-pressed="false" data-on="${t.a11yOff}" data-off="${t.a11y}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span>${t.a11y}</span></button>${LANGS.length>1?`<a class="lang" href="${t.lang==='ru'?'/en'+here:here.replace(/^\/en/,'')}" hreflang="${t.other}" lang="${t.other}"><span class="lang-full">${t.otherLabel}</span><span class="lang-code" aria-hidden="true">${t.other.toUpperCase()}</span></a>`:''}</span></header>
<main class="card">
${here===t.home||here==='/'?'':`<a class="back" href="${t.home}" data-back><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>${t.back}</a>
`}${body}
</main>
<p class="foot">${t.foot}</p>
</div>
<script>(()=>{const root=document.documentElement,button=document.querySelector('[data-a11y]');
 const paint=()=>{const on=root.classList.contains('a11y');button.setAttribute('aria-pressed',String(on));button.querySelector('span').textContent=on?button.dataset.on:button.dataset.off;};
 button.addEventListener('click',()=>{root.classList.toggle('a11y');try{localStorage.setItem('wa-a11y',root.classList.contains('a11y')?'1':'0');}catch(e){}paint();});paint();})();
document.querySelector('[data-back]')?.addEventListener('click',e=>{try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back();}}catch{}});</script>
</body>
</html>
`;
const crypto=require('crypto');const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT,f))).digest('hex').slice(0,10);
const out=(rel,html)=>{const file=path.join(ROOT,rel);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);};

// ---------- Home
for(const t of LANGS.map(l=>T[l])){
 out((t.lang==='en'?'en/':'')+'index.html',page(t,{title:'Wonder Atlas',description:t.about,path:t.home==='/'?'/':'/en/',body:`<h1>Wonder Atlas</h1>
<p class="date">${t.tagline}</p>
<p>${t.about}</p>
<div class="shots">${['home','game','chapters'].map((n,i)=>`<figure><img src="/screens/${n}.jpg?v=${hash('screens/'+n+'.jpg')}" width="720" height="1558" alt="${t.shots[i]}" loading="lazy"><figcaption>${t.shots[i]}</figcaption></figure>`).join('')}</div>
<div class="actions"><a class="button" href="${t.privacy}">${t.policy}</a><a class="button plain" href="${t.del}">${t.deleteTitle}</a></div>`}));
}

// ---------- Privacy policy
const privacy={
ru:`<h1>Политика конфиденциальности</h1>
<p class="date">Wonder Atlas · редакция от ${DATE.ru}</p>
<p>Эта политика описывает, какие данные использует игра Wonder Atlas для Android версии 1.7.2 и новее и что с ними происходит. Разработчик игры — ${DEV.ru}, связаться: ${mail}.</p>
<div class="short"><ul>
<li>В игре нет рекламы и покупок.</li>
<li>Игра отправляет в Google Firebase отчёты об ошибках и сведения о начале сеансов, чтобы находить сбои. Имя игрока, адрес почты и прогресс она в них не добавляет.</li>
<li>Вход в ${pg} и облачное сохранение необязательны.</li>
<li>Данные, которые уходят с телефона, обрабатывает Google. Разработчик их не продаёт.</li>
</ul></div>
<h2>Что хранится на телефоне</h2>
<p>Прогресс игры: пройденные уровни и главы, найденные слова, подсказки, монеты, подарки дня, а также настройки — тема, звук, вибрация, анимации, крупные буквы. Если вы вошли в ${pg}, на телефоне также хранятся имя и идентификатор игрока, чтобы не перепутать сохранения разных аккаунтов.</p>
<p>Резервное копирование данных игры в облако Google отключено. При прямом переносе данных со старого телефона на новый система может скопировать и сохранение игры.</p>
<h2>${pg}</h2>
<p>При запуске игра проверяет, выполнен ли вход в ${pg}; сервис может войти сам, если вы им уже пользуетесь. После входа игра получает от Google имя игрока, идентификатор игрока и фото профиля. Имя и фото она показывает в игре, а по идентификатору определяет, какому аккаунту принадлежит сохранение. В отчёты Firebase игра их не добавляет.</p>
<p>После входа копия прогресса и настроек сохраняется в облаке ${pg} в вашем аккаунте Google, чтобы продолжить игру на другом телефоне. Своих серверов у игры нет.</p>
<p>Компонент ${pg} сам передаёт в Google данные игрового профиля, а также диагностику и аналитические данные, по которым Google улучшает этот компонент. Подробнее — в <a href="https://developer.android.com/games/pgs/data-collection">описании Google</a> (на английском) и в <a href="https://policies.google.com/privacy?hl=ru">Политике конфиденциальности Google</a>.</p>
<p>Играть можно и без входа — тогда игра не сохраняет прогресс в облаке.</p>
<h2>Отчёты об ошибках: Google Firebase</h2>
<p>Игра использует Firebase Crashlytics, чтобы находить сбои и видеть, какая доля запусков проходит без них. Вместе с ним работают ещё два компонента Firebase: Sessions и Installations. Выключателя этих отчётов в настройках игры нет.</p>
<ul>
<li><b>Сбои.</b> Если игра вылетела, Google получает отчёт: где в коде произошла ошибка, состояние приложения, время сбоя, модель телефона, объём памяти, версии Android и игры, случайный идентификатор установки Crashlytics.</li>
<li><b>Ошибки JavaScript.</b> Игра добавляет в такой отчёт только тип ошибки, имя встроенного файла игры, номер строки и версию Android System WebView; сведения о телефоне и версии игры Crashlytics прикладывает так же, как к сбою. Текст ошибки, содержимое сохранения, имя игрока и параметры адреса не включаются. За один запуск отправляется не больше пяти разных отчётов.</li>
<li><b>Начало сеансов (Firebase Sessions).</b> Время начала сеанса, название и версия приложения, производитель и модель телефона, версия Android, тип сети.</li>
<li><b>Firebase Installations.</b> Создаёт идентификатор установки игры. Он обозначает установку, а не человека или телефон.</li>
</ul>
<p>Как при любом соединении с интернетом, серверы Google получают IP-адрес телефона. Firebase работает по <a href="https://policies.google.com/privacy?hl=ru">Политике конфиденциальности Google</a> и <a href="https://firebase.google.com/support/privacy">правилам обработки данных Firebase</a> (на английском). Данные передаются по защищённому соединению.</p>
<h2>Чего игра не собирает</h2>
<p>Игра не запрашивает доступ к местоположению, контактам, фото, микрофону и камере и разрешение на уведомления. Она не использует рекламный идентификатор, не собирает адрес электронной почты и платёжные данные. Разработчик не ведёт статистику о том, какие экраны вы открываете и как играете.</p>
<h2>Как долго хранятся данные и как их удалить</h2>
<ul>
<li>Прогресс на телефоне хранится, пока установлена игра. Он удаляется кнопкой «Удалить данные» в настройках игры, очисткой данных приложения или удалением игры.</li>
<li>Облачное сохранение хранится в вашем аккаунте Google, пока вы его не удалите: кнопкой «Удалить данные», если вы вошли в ${pg}, или <a href="https://support.google.com/googleplay/answer/9130646?hl=ru">в настройках профиля</a> ${pg}.</li>
<li>Отчёты об ошибках хранит Google. По <a href="https://firebase.google.com/support/privacy">документации Firebase</a>, Crashlytics хранит их вместе с идентификаторами 90 дней, после чего начинает удалять. Идентификатор Firebase Installations хранится до запроса на удаление и после него удаляется с серверов Google в течение 180 дней.</li>
<li>Кнопка «Удалить данные» запрашивает удаление идентификатора Firebase Installations и удаляет отчёты, которые ещё хранит Crashlytics на телефоне. Уже отправленные отчёты она не отзывает. Отчёт или запись о начале сеанса, которые до удаления были переданы на отправку без сети, могут уйти после её появления, обычно в течение 7 дней.</li>
</ul>
<p>Порядок удаления подробно описан на странице <a href="/delete/">«Как удалить данные»</a>.</p>
<h2>Дети</h2>
<p>Игра обрабатывает данные детей и взрослых одинаково, так, как описано выше, и не показывает рекламу. Если вы родитель и у вас есть вопросы о данных ребёнка, напишите на ${mail}.</p>
<h2>Изменения политики</h2>
<p>Если политика изменится, новая редакция появится на этой странице с новой датой.</p>
<h2>Контакты</h2>
<p>Вопросы о данных и этой политике: ${mail}.</p>`,
en:`<h1>Privacy Policy</h1>
<p class="date">Wonder Atlas · version of ${DATE.en}</p>
<p>This policy describes what data the Wonder Atlas game for Android, version 1.7.2 and later, uses and what happens to it. The game is developed by ${DEV.en}; contact: ${mail}.</p>
<div class="short"><ul>
<li>The game has no ads and no purchases.</li>
<li>The game sends error reports and session starts to Google Firebase to find crashes. It does not add your player name, email address or progress to them.</li>
<li>Signing in to Google Play Games and the cloud save are optional.</li>
<li>The data that leaves your phone is processed by Google. The developer does not sell it.</li>
</ul></div>
<h2>What is stored on your phone</h2>
<p>Your game progress: finished levels and chapters, found words, hints, coins and daily gifts, and your settings — theme, sound, vibration, animations and large letters. If you are signed in to Google Play Games, your player name and player ID are also kept on the phone, so that saves of different accounts are not mixed up.</p>
<p>Backup of the game's data to the Google cloud is turned off. When you transfer data directly from an old phone to a new one, the system may copy the game's save too.</p>
<h2>Google Play Games</h2>
<p>When it starts, the game checks whether you are signed in to Google Play Games; the service may sign you in by itself if you already use it. After sign-in the game receives your player name, player ID and profile picture from Google. It shows the name and picture in the game and uses the ID to tell which account a save belongs to. The game does not add them to Firebase reports.</p>
<p>After sign-in, a copy of your progress and settings is kept in the Google Play Games cloud in your Google account, so you can continue on another phone. The game has no servers of its own.</p>
<p>The Google Play Games component itself sends Google your games profile data, as well as diagnostics and analytics data that Google uses to improve the component. See <a href="https://developer.android.com/games/pgs/data-collection">Google's description</a> and the <a href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a>.</p>
<p>You can play without signing in; the game then does not save your progress to the cloud.</p>
<h2>Error reports: Google Firebase</h2>
<p>The game uses Firebase Crashlytics to find crashes and to see what share of launches go without them. Two more Firebase components work with it: Sessions and Installations. The game settings have no switch for these reports.</p>
<ul>
<li><b>Crashes.</b> If the game crashes, Google receives a report: where in the code the error happened, the state of the app, the time of the crash, the phone model, the amount of memory, the Android and game versions, and a random Crashlytics installation ID.</li>
<li><b>JavaScript errors.</b> The game adds only the error type, the name of the game's built-in file, the line number and the Android System WebView version to such a report; Crashlytics attaches details of the phone and the game version, as it does for a crash. The error text, the contents of your save, your player name and address parameters are not included. No more than five different reports are sent per launch.</li>
<li><b>Session starts (Firebase Sessions).</b> The time a session started, the app name and version, the phone manufacturer and model, the Android version and the network type.</li>
<li><b>Firebase Installations.</b> Creates an ID of the game's installation. It stands for an installation, not for a person or a phone.</li>
</ul>
<p>As with any internet connection, Google's servers receive your phone's IP address. Firebase works under the <a href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a> and the <a href="https://firebase.google.com/support/privacy">Firebase data processing rules</a>. Data is sent over a secure connection.</p>
<h2>What the game does not collect</h2>
<p>The game does not ask for access to your location, contacts, photos, microphone or camera, or for permission to send notifications. It does not use the advertising ID and does not collect email addresses or payment details. The developer keeps no statistics on which screens you open or how you play.</p>
<h2>How long data is kept and how to delete it</h2>
<ul>
<li>Progress on your phone is kept while the game is installed. It is removed with “Удалить данные” (Delete data) in the game settings, by clearing the app's data, or by uninstalling the game.</li>
<li>The cloud save stays in your Google account until you delete it: with “Удалить данные” (Delete data) if you are signed in to Google Play Games, or <a href="https://support.google.com/googleplay/answer/9130646?hl=en">in your Google Play Games profile settings</a>.</li>
<li>Error reports are kept by Google. According to the <a href="https://firebase.google.com/support/privacy">Firebase documentation</a>, Crashlytics keeps them together with the identifiers for 90 days and then starts removing them. The Firebase Installations ID is kept until deletion is requested and is then removed from Google's servers within 180 days.</li>
<li>“Удалить данные” (Delete data) requests deletion of the Firebase Installations ID and deletes the reports Crashlytics still keeps on the phone. It does not recall reports already sent. A report or a session start that was handed over for sending without a network before the deletion may still go when the network is back, usually within 7 days.</li>
</ul>
<p>The deletion steps are described in detail on <a href="/en/delete/">How to delete your data</a>.</p>
<h2>Children</h2>
<p>The game handles the data of children and adults in the same way, as described above, and shows no ads. If you are a parent and have questions about your child's data, write to ${mail}.</p>
<h2>Changes to this policy</h2>
<p>If this policy changes, the new version will appear on this page with a new date.</p>
<h2>Contact</h2>
<p>Questions about your data or this policy: ${mail}.</p>`};
for(const t of LANGS.map(l=>T[l]))out((t.lang==='en'?'en/':'')+'privacy/index.html',page(t,{title:t.policy+' · Wonder Atlas',description:t.policy+' Wonder Atlas',path:t.privacy,body:privacy[t.lang]}));

// ---------- Deleting data
const steps=texts=>`<ol class="shots steps">${['settings','confirm','done'].map((n,i)=>`<li><img src="/screens/delete-${n}.jpg?v=${hash('screens/delete-'+n+'.jpg')}" width="720" height="1558" alt="" loading="lazy"><p class="cap">${texts[i]}</p></li>`).join('')}</ol>`;
const del={
ru:`<h1>Как удалить данные</h1>
<p class="date">Wonder Atlas · ${DEV.ru}</p>
<p>У Wonder Atlas нет своего аккаунта: игра хранит прогресс на телефоне и, если вы вошли в ${pg}, копию прогресса в его облачных сохранениях.</p>
<h2>В игре</h2>
${steps(['Откройте настройки (шестерёнка на главном экране) и внизу нажмите «Удалить данные».','Напишите «удалить данные» и нажмите «Удалить». Так данные не удалятся случайным нажатием.','Готово: нажмите «Выйти», игра закроется.'])}
<p>Вернуть удалённый прогресс нельзя. Если снова открыть игру, путешествие начнётся с первого уровня.</p>
<h2>Что удаляется</h2>
<ul>
<li><b>Если вы вошли в ${pg}</b>, сначала удаляется облачное сохранение Wonder Atlas, затем прогресс и настройки на телефоне. Если облако не подтвердило удаление, прогресс на телефоне остаётся, а синхронизация приостанавливается. Удаление можно повторить сразу, а при следующем запуске игры — завершить или отменить.</li>
<li><b>Если вы не вошли</b>, удаляются только данные на телефоне. Копия в облаке, если она есть, останется. Чтобы удалить и её, войдите в ${pg} в профиле игры и повторите удаление.</li>
<li><b>Данные Firebase.</b> Игра запоминает запрос на удаление идентификатора Firebase Installations и повторяет его при следующих запусках, пока сервис не ответит. Для этого нужен интернет; прогресс на телефоне удаляется и без него. Отчёты об ошибках, которые ещё хранит Crashlytics на телефоне, удаляются при следующем запуске игры.</li>
</ul>
<p>После удаления игра не создаёт новую облачную копию, пока вы не начнёте игру заново.</p>
<h2>Что остаётся</h2>
<ul>
<li>Уже отправленные отчёты об ошибках и сведения о сеансах кнопка не отзывает. По <a href="https://firebase.google.com/support/privacy">документации Firebase</a> (на английском), Crashlytics хранит отчёты 90 дней, после чего начинает удалять, а идентификатор Firebase Installations удаляется с серверов Google в течение 180 дней после запроса.</li>
<li>Отчёт или запись о начале сеанса, которые до удаления были переданы на отправку без сети, могут уйти после её появления, обычно в течение 7 дней.</li>
<li>Когда удаление данных Firebase закончится, игра снова включит отчёты об ошибках, а Firebase может создать новый идентификатор.</li>
</ul>
<h2>Без игры</h2>
<ul>
<li>Прогресс на телефоне: удалите игру или очистите её данные в настройках Android (Приложения → Wonder Atlas → Хранилище → Очистить данные). Запрос на удаление данных Firebase при этом не отправляется.</li>
<li>Облачное сохранение: удалите данные игры в профиле ${pg} по <a href="https://support.google.com/googleplay/answer/9130646?hl=ru">инструкции Google</a>. Удаление игры с телефона облачное сохранение не удаляет.</li>
</ul>
<p>Если нужна помощь или есть вопросы о данных, напишите на ${mail}.</p>`,
en:`<h1>How to delete your data</h1>
<p class="date">Wonder Atlas · ${DEV.en}</p>
<p>Wonder Atlas has no account of its own: the game keeps your progress on your phone and, if you are signed in to Google Play Games, a copy of it in Play Games saved games.</p>
<h2>In the game</h2>
${steps(['Open the settings (the gear on the home screen) and tap “Удалить данные” (Delete data) at the bottom.','Type “удалить данные” (delete data) and tap “Удалить” (Delete), so a tap by mistake deletes nothing.','Done: tap “Выйти” (Exit) and the game closes.'])}
<p>Deleted progress cannot be restored. If you open the game again, the journey starts from the first level.</p>
<h2>What is deleted</h2>
<ul>
<li><b>If you are signed in to Google Play Games</b>, the Wonder Atlas cloud save is deleted first, then the progress and settings on your phone. If the cloud does not confirm the deletion, the progress on the phone stays and syncing is paused. You can repeat the deletion right away, and at the next start of the game finish or cancel it.</li>
<li><b>If you are not signed in</b>, only the data on the phone is deleted. The copy in the cloud, if there is one, stays. To delete it too, sign in to Google Play Games in the game's profile and repeat the deletion.</li>
<li><b>Firebase data.</b> The game remembers the request to delete the Firebase Installations ID and repeats it at the next starts until the service answers. This needs the internet; the progress on the phone is deleted without it too. Error reports that Crashlytics still keeps on the phone are deleted at the next start of the game.</li>
</ul>
<p>After the deletion the game creates no new cloud copy until you start a new game.</p>
<h2>What remains</h2>
<ul>
<li>The button does not recall error reports and session data already sent. According to the <a href="https://firebase.google.com/support/privacy">Firebase documentation</a>, Crashlytics keeps reports for 90 days and then starts removing them, and the Firebase Installations ID is removed from Google's servers within 180 days of the request.</li>
<li>A report or a session start that was handed over for sending without a network before the deletion may still go when the network is back, usually within 7 days.</li>
<li>When the deletion of Firebase data is finished, the game turns error reports on again, and Firebase may create a new ID.</li>
</ul>
<h2>Without the game</h2>
<ul>
<li>Progress on your phone: uninstall the game or clear its data in Android settings (Apps → Wonder Atlas → Storage → Clear data). This does not send a request to delete Firebase data.</li>
<li>The cloud save: delete the game's data in your Google Play Games profile, following <a href="https://support.google.com/googleplay/answer/9130646?hl=en">Google's instructions</a>. Uninstalling the game does not delete the cloud save.</li>
</ul>
<p>If you need help or have questions about your data, write to ${mail}.</p>`};
for(const t of LANGS.map(l=>T[l]))out((t.lang==='en'?'en/':'')+'delete/index.html',page(t,{title:t.deleteTitle+' · Wonder Atlas',description:t.deleteTitle+' Wonder Atlas',path:t.del,body:del[t.lang]}));

out('404.html',page(T.ru,{title:'Wonder Atlas',description:T.ru.about,path:'/',body:`<h1>Страница не найдена</h1>${LANGS.includes('en')?'<p>Page not found.</p>':''}<div class="actions"><a class="button" href="/">Wonder Atlas</a>${LANGS.includes('en')?'<a class="button plain" href="/en/">English</a>':''}</div>`}));
console.log('ok');
