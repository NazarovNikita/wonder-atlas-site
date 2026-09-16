// Pages of wonder-atlas.nazarov.io: the game, the privacy policy and how to delete data. The English texts are kept
// here but not published while the game itself (and so its screenshots) is only in Russian: add 'en' to LANGS.
const fs=require('fs'),path=require('path');
const ROOT=__dirname;
const EMAIL='privacy@wonder-atlas.nazarov.io';
const DEV={ru:'Никита Назаров',en:'Nikita Nazarov'};
const DATE={ru:'16 сентября 2026 года',en:'September 16, 2026'};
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
<p class="date">Wonder Atlas · действует с ${DATE.ru}</p>
<p>Эта политика описывает, какие данные использует игра Wonder Atlas для Android и что с ними происходит. Разработчик игры — ${DEV.ru}, связаться: ${mail}.</p>
<div class="short"><ul>
<li>В игре нет рекламы и покупок.</li>
<li>Чтобы находить ошибки и улучшать игру, она отправляет в сервисы Google Firebase отчёты о сбоях и обезличенную статистику использования. Имени, почты и прогресса игры в них нет.</li>
<li>Данные не продаются и никому не передаются.</li>
</ul></div>
<h2>Что хранится на телефоне</h2>
<p>Прогресс игры: пройденные уровни и главы, найденные слова, подсказки, монеты, подарки дня, а также настройки — тема, звук, вибрация, анимации, крупные буквы. Эти данные хранятся только в памяти приложения на вашем телефоне. Чтобы сохранение нельзя было подделать, оно заверяется ключом из системного хранилища Android (Keystore); ключ не покидает телефон. Резервное копирование Android для игры отключено.</p>
<h2>Вход через ${pg}</h2>
<p>Если вы вошли в ${pg}, игра получает от Google ваше имя игрока и фото профиля. Они нужны только для того, чтобы показать их в игре, и никуда не отправляются.</p>
<p>Копия прогресса сохраняется в облачных сохранениях ${pg} в вашем аккаунте Google, чтобы продолжить игру на другом телефоне. У разработчика нет доступа к этому облаку. Вход и облачные сохранения обеспечивает Google по <a href="https://policies.google.com/privacy?hl=ru">Политике конфиденциальности Google</a>.</p>
<p>Играть можно и без входа — тогда прогресс хранится только на телефоне.</p>
<h2>Сервисы Google Firebase</h2>
<p>Игра использует сервисы Firebase компании Google. Они работают по <a href="https://policies.google.com/privacy?hl=ru">Политике конфиденциальности Google</a> и <a href="https://firebase.google.com/support/privacy">условиям обработки данных Firebase</a>.</p>
<ul>
<li><b>Firebase Crashlytics — отчёты о сбоях.</b> Если игра вылетела, Google получает отчёт: где в коде произошла ошибка, модель телефона, версия Android и игры, свободная память, случайный идентификатор установки. Отчёты хранятся до 90 дней.</li>
<li><b>Google Analytics для Firebase — статистика использования.</b> Запуски и продолжительность игры, открытые экраны, версия игры, модель телефона, язык, страна и город, определённые по IP-адресу (сам адрес не сохраняется), случайный идентификатор установки приложения. Разработчик видит только сводные отчёты и не может связать их с конкретным человеком. Данные хранятся 2 месяца и затем удаляются автоматически. Сбор рекламного идентификатора и персонализация рекламы отключены.</li>
<li><b>Firebase Cloud Messaging — уведомления.</b> Телефон получает случайный токен, по которому игре можно прислать уведомление. Игра не показывает уведомления без разрешения Android.</li>
</ul>
<h2>Чего игра не собирает</h2>
<p>Игра не запрашивает доступ к местоположению, контактам, фото, микрофону и камере, не использует рекламный идентификатор, не собирает адрес электронной почты и платёжные данные.</p>
<h2>Как долго хранятся данные и как их удалить</h2>
<ul>
<li>Прогресс на телефоне хранится, пока установлена игра. Он удаляется кнопкой «Удалить данные» в настройках игры, очисткой данных приложения или удалением игры.</li>
<li>Облачное сохранение хранится в вашем аккаунте Google, пока вы его не удалите: кнопкой «Удалить данные» в игре или средствами ${pg}.</li>
<li>Кнопка «Удалить данные» также сбрасывает статистику Firebase на телефоне, удаляет неотправленные отчёты о сбоях, токен уведомлений и идентификатор установки. Уже отправленные обезличенные данные не связаны с вами и удаляются автоматически: статистика через 2 месяца, отчёты о сбоях через 90 дней.</li>
</ul>
<p>Подробно — на странице <a href="/delete/">«Как удалить данные»</a>.</p>
<h2>Дети</h2>
<p>Игра не собирает персональные данные ни у взрослых, ни у детей сверх описанного выше и не показывает рекламу. Если вы родитель и у вас есть вопросы о данных ребёнка, напишите на ${mail}.</p>
<h2>Изменения политики</h2>
<p>Если политика изменится, новая версия появится на этой странице с новой датой вступления в силу.</p>
<h2>Контакты</h2>
<p>Вопросы о данных и этой политике: ${mail}.</p>`,
en:`<h1>Privacy Policy</h1>
<p class="date">Wonder Atlas · effective ${DATE.en}</p>
<p>This policy describes what data the Wonder Atlas game for Android uses and what happens to it. The game is developed by ${DEV.en}; contact: ${mail}.</p>
<div class="short"><ul>
<li>The game has no ads and no purchases.</li>
<li>To find bugs and improve the game, it sends crash reports and anonymous usage statistics to Google Firebase. They contain no name, email or game progress.</li>
<li>Your data is never sold or shared with anyone.</li>
</ul></div>
<h2>What is stored on your phone</h2>
<p>Your game progress: finished levels and chapters, found words, hints, coins and daily gifts, and your settings — theme, sound, vibration, animations and large letters. This data is kept only in the app's storage on your phone. So that a save cannot be forged, it is sealed with a key from the Android Keystore; the key never leaves the phone. Android backup is turned off for the game.</p>
<h2>Signing in with Google Play Games</h2>
<p>If you sign in to Google Play Games, the game receives your Play Games player name and profile picture from Google. They are used only to show them in the game and are not sent anywhere.</p>
<p>A copy of your progress is kept in Google Play Games saved games in your Google account, so you can continue on another phone. The developer has no access to this cloud storage. Sign-in and saved games are provided by Google under the <a href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a>.</p>
<p>You can play without signing in; your progress then stays only on your phone.</p>
<h2>Google Firebase services</h2>
<p>The game uses Firebase services by Google, which work under the <a href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a> and the <a href="https://firebase.google.com/support/privacy">Firebase data processing terms</a>.</p>
<ul>
<li><b>Firebase Crashlytics — crash reports.</b> If the game crashes, Google receives a report: where in the code the error happened, the phone model, Android and game versions, free memory and a random installation ID. Reports are kept for up to 90 days.</li>
<li><b>Google Analytics for Firebase — usage statistics.</b> Launches and play time, opened screens, the game version, phone model, language, and the country and city derived from the IP address (the address itself is not stored), and a random app installation ID. The developer sees only aggregated reports and cannot link them to a person. The data is kept for 2 months and then deleted automatically. Collection of the advertising ID and ad personalization are turned off.</li>
<li><b>Firebase Cloud Messaging — notifications.</b> The phone receives a random token that lets the game send it a notification. The game shows no notifications without Android's permission.</li>
</ul>
<h2>What the game does not collect</h2>
<p>The game does not ask for access to your location, contacts, photos, microphone or camera, does not use the advertising ID, and does not collect email addresses or payment details.</p>
<h2>How long data is kept and how to delete it</h2>
<ul>
<li>Progress on your phone is kept while the game is installed. It is removed with “Удалить данные” (Delete data) in the game settings, by clearing the app's data, or by uninstalling the game.</li>
<li>The cloud save stays in your Google account until you delete it — with “Удалить данные” (Delete data) in the game or through Google Play Games.</li>
<li>“Удалить данные” (Delete data) also resets Firebase statistics on the phone and deletes unsent crash reports, the notification token and the installation ID. Anonymous data already sent is not linked to you and is deleted automatically: statistics after 2 months, crash reports after 90 days.</li>
</ul>
<p>See <a href="/en/delete/">How to delete your data</a> for the details.</p>
<h2>Children</h2>
<p>The game collects no personal data from adults or children beyond what is described above and shows no ads. If you are a parent and have questions about your child's data, write to ${mail}.</p>
<h2>Changes to this policy</h2>
<p>If this policy changes, the new version will appear on this page with a new effective date.</p>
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
<p>Игра удалит прогресс на этом телефоне и, если вы вошли в ${pg}, облачное сохранение Wonder Atlas. Отменить удаление нельзя. Если снова открыть игру, путешествие начнётся с первого уровня.</p>
<h2>Без игры</h2>
<ul>
<li>Прогресс на телефоне: удалите игру или очистите её данные в настройках Android (Приложения → Wonder Atlas → Хранилище → Очистить данные).</li>
<li>Облачное сохранение и профиль ${pg} управляются Google: их можно удалить в настройках самого приложения и аккаунта Google.</li>
</ul>
<h2>Что остаётся</h2>
<p>Кнопка «Удалить данные» также сбрасывает статистику Firebase на телефоне и удаляет неотправленные отчёты о сбоях, токен уведомлений и идентификатор установки. Ранее отправленные отчёты о сбоях и обезличенная статистика не связаны с вашим именем и удаляются автоматически: статистика через 2 месяца, отчёты о сбоях через 90 дней.</p>
<p>Если нужна помощь или есть вопросы о данных, напишите на ${mail}.</p>`,
en:`<h1>How to delete your data</h1>
<p class="date">Wonder Atlas · ${DEV.en}</p>
<p>Wonder Atlas has no account of its own: the game keeps your progress on your phone and, if you are signed in to Google Play Games, a copy of it in Play Games saved games.</p>
<h2>In the game</h2>
${steps(['Open the settings (the gear on the home screen) and tap “Удалить данные” (Delete data) at the bottom.','Type “удалить данные” (delete data) and tap “Удалить” (Delete), so a tap by mistake deletes nothing.','Done: tap “Выйти” (Exit) and the game closes.'])}
<p>The game deletes the progress on this phone and, if you are signed in to Play Games, the Wonder Atlas cloud save in Google Play Games. This cannot be undone. If you open the game again, the journey starts from the first level.</p>
<h2>Without the game</h2>
<ul>
<li>Progress on your phone: uninstall the game or clear its data in Android settings (Apps → Wonder Atlas → Storage → Clear data).</li>
<li>The cloud save and your Google Play Games profile are managed by Google: you can delete them in the Google Play Games and Google account settings.</li>
</ul>
<h2>What remains</h2>
<p>“Удалить данные” (Delete data) also resets Firebase statistics on the phone and deletes unsent crash reports, the notification token and the installation ID. Crash reports and anonymous statistics sent earlier are not linked to your name and are deleted automatically: statistics after 2 months, crash reports after 90 days.</p>
<p>If you need help or have questions about your data, write to ${mail}.</p>`};
for(const t of LANGS.map(l=>T[l]))out((t.lang==='en'?'en/':'')+'delete/index.html',page(t,{title:t.deleteTitle+' · Wonder Atlas',description:t.deleteTitle+' Wonder Atlas',path:t.del,body:del[t.lang]}));

out('404.html',page(T.ru,{title:'Wonder Atlas',description:T.ru.about,path:'/',body:`<h1>Страница не найдена</h1>${LANGS.includes('en')?'<p>Page not found.</p>':''}<div class="actions"><a class="button" href="/">Wonder Atlas</a>${LANGS.includes('en')?'<a class="button plain" href="/en/">English</a>':''}</div>`}));
console.log('ok');
