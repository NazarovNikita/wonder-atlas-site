// Pages of wonder-atlas.nazarov.io: the game, the privacy policy and how to delete data, in Russian and English.
const fs=require('fs'),path=require('path');
const ROOT=__dirname;
const EMAIL='privacy@wonder-atlas.nazarov.io';
const DEV={ru:'Никита Назаров',en:'Nikita Nazarov'};
const DATE={ru:'15 сентября 2026 года',en:'September 15, 2026'};
const mail=`<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const T={
 ru:{lang:'ru',other:'en',otherLabel:'English',home:'/',privacy:'/privacy/',del:'/delete/',
  tagline:'Мир открывается по слову',
  about:'Wonder Atlas — игра-кроссворд: собирайте слова из букв круга, открывайте главы и места путешествия. Без рекламы и покупок, играть можно без интернета.',
  policy:'Политика конфиденциальности',deleteTitle:'Как удалить данные',shots:['Главный экран: глава путешествия и подарок дня','Кроссворд и круг букв','Главы путешествия'],
  foot:`Разработчик: ${DEV.ru} · ${mail}`},
 en:{lang:'en',other:'ru',otherLabel:'Русский',home:'/en/',privacy:'/en/privacy/',del:'/en/delete/',
  tagline:'The world opens word by word',
  about:'Wonder Atlas is a crossword game: build words from the letters of the wheel and open the chapters and places of a journey. No ads and no purchases; it plays offline.',
  policy:'Privacy Policy',deleteTitle:'How to delete your data',shots:['Home: a chapter of the journey and the daily gift','The crossword and the letter wheel','The chapters of the journey'],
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
<link rel="alternate" hreflang="ru" href="https://wonder-atlas.nazarov.io${here.replace(/^\/en/,'')}">
<link rel="alternate" hreflang="en" href="https://wonder-atlas.nazarov.io${here.startsWith('/en')?here:'/en'+here}">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<div class="page">
<header class="top"><a class="brand" href="${t.home}"><img src="/icon.png" alt="" width="48" height="48">Wonder Atlas</a><a class="lang" href="${t.lang==='ru'?'/en'+here:here.replace(/^\/en/,'')}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a></header>
<main class="card">
${body}
</main>
<p class="foot">${t.foot}</p>
</div>
</body>
</html>
`;
const out=(rel,html)=>{const file=path.join(ROOT,rel);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);};

// ---------- Home
for(const t of Object.values(T)){
 out((t.lang==='en'?'en/':'')+'index.html',page(t,{title:'Wonder Atlas',description:t.about,path:t.home==='/'?'/':'/en/',body:`<h1>Wonder Atlas</h1>
<p class="date">${t.tagline}</p>
<p>${t.about}</p>
<div class="shots">${['home','game','chapters'].map((n,i)=>`<figure><img src="/screens/${n}.jpg" width="720" height="1558" alt="${t.shots[i]}" loading="lazy"><figcaption>${t.shots[i]}</figcaption></figure>`).join('')}</div>
<div class="actions"><a class="button" href="${t.privacy}">${t.policy}</a><a class="button plain" href="${t.del}">${t.deleteTitle}</a></div>`}));
}

// ---------- Privacy policy
const privacy={
ru:`<h1>Политика конфиденциальности</h1>
<p class="date">Wonder Atlas · действует с ${DATE.ru}</p>
<p>Эта политика описывает, какие данные использует игра Wonder Atlas для Android и что с ними происходит. Разработчик игры — ${DEV.ru}, связаться: ${mail}.</p>
<div class="short"><ul>
<li>В игре нет рекламы, аналитики и покупок.</li>
<li>У игры нет своих серверов: разработчик не получает и не хранит ваши данные.</li>
<li>Данные не продаются и никому не передаются.</li>
</ul></div>
<h2>Что хранится на телефоне</h2>
<p>Прогресс игры: пройденные уровни и главы, найденные слова, подсказки, монеты, подарки дня, а также настройки — тема, звук, вибрация, анимации, крупные буквы. Эти данные хранятся только в памяти приложения на вашем телефоне. Чтобы сохранение нельзя было подделать, оно заверяется ключом из системного хранилища Android (Keystore); ключ не покидает телефон. Резервное копирование Android для игры отключено.</p>
<h2>Вход через Google Play Игры</h2>
<p>Если вы вошли в Google Play Игры, игра получает от Google ваше имя игрока и фото профиля Play Игр. Они нужны только для того, чтобы показать их в игре, и никуда не отправляются.</p>
<p>Копия прогресса сохраняется в облачных сохранениях Google Play Игр в вашем аккаунте Google, чтобы продолжить игру на другом телефоне. У разработчика нет доступа к этому облаку. Вход и облачные сохранения обеспечивает Google по <a href="https://policies.google.com/privacy?hl=ru">Политике конфиденциальности Google</a>.</p>
<p>Играть можно и без входа — тогда прогресс хранится только на телефоне.</p>
<h2>Чего игра не собирает</h2>
<p>Игра не запрашивает доступ к местоположению, контактам, фото, микрофону и камере, не использует рекламный идентификатор, не собирает адрес электронной почты и платёжные данные.</p>
<h2>Как долго хранятся данные и как их удалить</h2>
<ul>
<li>Прогресс на телефоне хранится, пока установлена игра. Он удаляется кнопкой «Удалить мои данные» в настройках игры, очисткой данных приложения или удалением игры.</li>
<li>Облачное сохранение хранится в вашем аккаунте Google, пока вы его не удалите: кнопкой «Удалить мои данные» в игре или средствами Google Play Игр.</li>
</ul>
<p>Подробно — на странице <a href="/delete/">«Как удалить данные»</a>.</p>
<h2>Дети</h2>
<p>Игра не собирает персональные данные ни у взрослых, ни у детей сверх описанного выше. Если вы родитель и у вас есть вопросы о данных ребёнка, напишите на ${mail}.</p>
<h2>Изменения политики</h2>
<p>Если политика изменится, новая версия появится на этой странице с новой датой вступления в силу.</p>
<h2>Контакты</h2>
<p>Вопросы о данных и этой политике: ${mail}.</p>`,
en:`<h1>Privacy Policy</h1>
<p class="date">Wonder Atlas · effective ${DATE.en}</p>
<p>This policy describes what data the Wonder Atlas game for Android uses and what happens to it. The game is developed by ${DEV.en}; contact: ${mail}.</p>
<div class="short"><ul>
<li>The game has no ads, no analytics and no purchases.</li>
<li>The game has no servers of its own: the developer does not receive or store your data.</li>
<li>Your data is never sold or shared with anyone.</li>
</ul></div>
<h2>What is stored on your phone</h2>
<p>Your game progress: finished levels and chapters, found words, hints, coins and daily gifts, and your settings — theme, sound, vibration, animations and large letters. This data is kept only in the app's storage on your phone. So that a save cannot be forged, it is sealed with a key from the Android Keystore; the key never leaves the phone. Android backup is turned off for the game.</p>
<h2>Signing in with Google Play Games</h2>
<p>If you sign in to Google Play Games, the game receives your Play Games player name and profile picture from Google. They are used only to show them in the game and are not sent anywhere.</p>
<p>A copy of your progress is kept in Google Play Games saved games in your Google account, so you can continue on another phone. The developer has no access to this cloud storage. Sign-in and saved games are provided by Google under the <a href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a>.</p>
<p>You can play without signing in; your progress then stays only on your phone.</p>
<h2>What the game does not collect</h2>
<p>The game does not ask for access to your location, contacts, photos, microphone or camera, does not use the advertising ID, and does not collect email addresses or payment details.</p>
<h2>How long data is kept and how to delete it</h2>
<ul>
<li>Progress on your phone is kept while the game is installed. It is removed with “Delete my data” in the game settings, by clearing the app's data, or by uninstalling the game.</li>
<li>The cloud save stays in your Google account until you delete it — with “Delete my data” in the game or through Google Play Games.</li>
</ul>
<p>See <a href="/en/delete/">How to delete your data</a> for the details.</p>
<h2>Children</h2>
<p>The game collects no personal data from adults or children beyond what is described above. If you are a parent and have questions about your child's data, write to ${mail}.</p>
<h2>Changes to this policy</h2>
<p>If this policy changes, the new version will appear on this page with a new effective date.</p>
<h2>Contact</h2>
<p>Questions about your data or this policy: ${mail}.</p>`};
for(const t of Object.values(T))out((t.lang==='en'?'en/':'')+'privacy/index.html',page(t,{title:t.policy+' · Wonder Atlas',description:t.policy+' Wonder Atlas',path:t.privacy,body:privacy[t.lang]}));

// ---------- Deleting data
const del={
ru:`<h1>Как удалить данные</h1>
<p class="date">Wonder Atlas · ${DEV.ru}</p>
<p>У Wonder Atlas нет своего аккаунта: игра хранит прогресс на телефоне и, если вы вошли в Google Play Игры, копию прогресса в облачных сохранениях Play Игр.</p>
<h2>В игре</h2>
<ol>
<li>Откройте настройки игры (шестерёнка на главном экране).</li>
<li>Внизу нажмите «Удалить мои данные» и подтвердите.</li>
</ol>
<p>Игра сразу удалит прогресс на этом телефоне и облачное сохранение Wonder Atlas в Google Play Играх и начнёт путешествие с первого уровня. Отменить удаление нельзя.</p>
<h2>Без игры</h2>
<ul>
<li>Прогресс на телефоне: удалите игру или очистите её данные в настройках Android (Приложения → Wonder Atlas → Хранилище → Очистить данные).</li>
<li>Облачное сохранение и профиль Google Play Игр управляются Google: их можно удалить в настройках Google Play Игр и аккаунта Google.</li>
</ul>
<h2>Что остаётся</h2>
<p>Разработчик не хранит ваших данных, поэтому после удаления у него ничего не остаётся. Если нужна помощь, напишите на ${mail}.</p>`,
en:`<h1>How to delete your data</h1>
<p class="date">Wonder Atlas · ${DEV.en}</p>
<p>Wonder Atlas has no account of its own: the game keeps your progress on your phone and, if you are signed in to Google Play Games, a copy of it in Play Games saved games.</p>
<h2>In the game</h2>
<ol>
<li>Open the game settings (the gear on the home screen).</li>
<li>At the bottom, tap “Delete my data” and confirm.</li>
</ol>
<p>The game immediately deletes the progress on this phone and the Wonder Atlas cloud save in Google Play Games, and starts the journey again from the first level. This cannot be undone.</p>
<h2>Without the game</h2>
<ul>
<li>Progress on your phone: uninstall the game or clear its data in Android settings (Apps → Wonder Atlas → Storage → Clear data).</li>
<li>The cloud save and your Google Play Games profile are managed by Google: you can delete them in the Google Play Games and Google account settings.</li>
</ul>
<h2>What remains</h2>
<p>The developer keeps none of your data, so nothing remains with the developer after deletion. If you need help, write to ${mail}.</p>`};
for(const t of Object.values(T))out((t.lang==='en'?'en/':'')+'delete/index.html',page(t,{title:t.deleteTitle+' · Wonder Atlas',description:t.deleteTitle+' Wonder Atlas',path:t.del,body:del[t.lang]}));

out('404.html',page(T.ru,{title:'Wonder Atlas',description:T.ru.about,path:'/',body:`<h1>Страница не найдена</h1><p>Page not found.</p><div class="actions"><a class="button" href="/">Wonder Atlas</a><a class="button plain" href="/en/">English</a></div>`}));
console.log('ok');
