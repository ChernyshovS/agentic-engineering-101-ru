'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)],view=$('#view'),{modules,pages,movies}=DATA;
const pad=n=>String(n).padStart(2,'0'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),key='ae101.study.v1';
let state={lang:0,done:{},notes:{},check:{},scroll:{},answers:{},positions:{},played:{},video:{},sub:0},storage=true;
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{storage=false}
let id='',part='',num=0,mod,timer,scrollTimer,opening=false;
const resources={glossary:'Словарь терминов','prompt-patterns':'Шаблоны запросов',tools:'Инструменты',sources:'Источники','build-your-own-skills':'Как создавать навыки','where-we-are-heading':'Направления развития','your-own-operating-loop':'Личный рабочий цикл',issues:'Каталог задач Shelf',shelf:'Запуск Shelf'};
const labels={start:'Обзор',lesson:'Урок',read:'Чтение',lab:'Практика',video:'Видео',codex:'Codex',test:'Тест'};
const level=i=>i<4?'Базовый':i<7?'Средний':'Продвинутый';
const title=k=>resources[k]||({library:'Справочники и Shelf',about:'О курсе и прогрессе'})[k]||modules[+k.slice(0,2)]?.title+' · '+labels[k.slice(3)];
function toast(s){$('#toast').textContent=s;$('#toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('#toast').style.display='none',2600)}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storage=false;toast('Хранилище недоступно. Экспортируйте прогресс.')}}
function count(i){return ['lesson','lab','test'].filter(t=>state.done[pad(i)+'-'+t]).length}
function navigation(){
 $('#score').textContent=modules.reduce((s,_,i)=>s+count(i),0)+' / 33';$('progress').value=parseInt($('#score').textContent);
 $('#nav').innerHTML=modules.map((m,i)=>([0,4,7].includes(i)?'<small>'+level(i)+'</small>':'')+'<a class="'+(num===i?'active':'')+'" href="#'+pad(i)+'-start"><b>'+pad(i)+'</b><span>'+m.title+'</span><span class="space"></span>'+(count(i)===3?'✓':count(i)?'◐':'')+'</a>').join('');
 $('#lang').textContent=state.lang?'EN → RU':'RU → EN';$('#note').textContent=state.notes[id]?'Заметки •':'Заметки';
}
function path(t){return '#'+pad(num)+'-'+t}
function link(t,s,cls=''){return '<a class="btn '+cls+'" href="'+path(t)+'">'+s+'</a>'}
function ext(url,s){return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(s)+' ↗</a>'}
function footer(next){let done=['lesson','lab'].includes(part);return '<div class="foot">'+(done?'<button id="mark" class="'+(state.done[id]?'ok':'primary')+'">'+(state.done[id]?'✓ Пройдено · отменить':part==='lab'?'Практика выполнена':'Урок прочитан')+'</button>':'')+(next?link(next,labels[next]+' →'):num<10?'<a class="btn primary" href="#'+pad(num+1)+'-start">Следующий модуль →</a>':'<a class="btn" href="#about">Итоги курса →</a>')+'</div>'}
function overview(){
 let entries=[['lesson','Теория',mod.a+' мин · основные понятия'],['lab','Лабораторная',mod.b+' мин · проект Shelf'],['test','Самопроверка','2 вопроса с объяснениями']];
 return '<div class="hero"><small>Задача модуля</small><p>'+mod.intro+'</p><div class="actions">'+link('lesson',state.scroll[pad(num)+'-lesson']?'Продолжить урок →':'Открыть урок →','primary')+link('video','▷ Видео · '+movies.filter(x=>+x.m===num).length)+'</div></div><h2>План занятия</h2><div class="cards">'+entries.map(([t,h,desc],i)=>'<a class="card" href="'+path(t)+'"><small>'+(state.done[pad(num)+'-'+t]?'✓ Пройдено':'Этап 0'+(i+1))+'</small><strong>'+h+'</strong><p>'+desc+'</p></a>').join('')+'</div><h2>Что предстоит сделать</h2><ol class="steps">'+mod.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><div class="actions">'+link('codex','Пример для Codex →')+ext('https://agenticengineeracademy.ai/modulo/'+pad(num),'Модуль в академии')+'</div><p class="hint">Обзор, примеры Codex и тесты подготовлены для этой локальной версии. Прогресс хранится в текущем профиле браузера. '+(!num?'Начните с '+ext('practice/shelf/README.md','описания Shelf')+' или откройте <a href="#shelf">перевод</a>.':'')+'</p>'
}
function codex(){return '<div class="hero"><small>Дополнение к курсу · Codex</small><p>Откройте отдельную рабочую копию Shelf. Передайте агенту этот запрос и сопоставьте ответ с материалами практикума.</p></div><h2>Стартовый запрос</h2><pre><code>'+esc(mod.prompt)+'</code></pre><h2>Как оценить ответ</h2><ol class="steps">'+mod.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><p>Для работы сетевого агента нужен интернет. Отправка изменений в GitHub, установка хуков и публикация результатов требуют вашего решения.</p>'+footer('test')}
const answers=[1,3,2,1,3,1,2,3,1,2,3,1,2,1,2,3,1,2,3,1,2,1];
function quiz(){
 const a=state.answers[id]||[],n=mod.quiz.filter((q,i)=>a[i]===answers[2*num+i]).length;
 state.done[id]=n===2;save();navigation();
 return '<p class="hint">Самопроверка локальной версии · верно '+n+' из 2. Можно попробовать ещё раз.</p>'+mod.quiz.map((q,i)=>'<div class="question"><h3>'+(i+1)+'. '+q[0]+'</h3>'+q.slice(1,4).map((text,j)=>'<button data-q="'+i+'" data-j="'+(j+1)+'" class="option '+(a[i]===j+1?(a[i]===answers[2*num+i]?'yes':'no'):'')+'">'+text+'</button>').join('')+(a[i]?'<p><b>'+(a[i]===answers[2*num+i]?'Верно. ':'Попробуйте ещё раз. ')+'</b>'+q[4]+'</p>':'')+'</div>').join('')+(n===2?'<p class="ok panel">✓ Тест пройден</p>':'')+footer()
}
const flows={
 0:['Один агент|Согласуйте задачу и способ проверить результат.','Контекст|Запишите принятые решения рядом с проектом.','Несколько направлений|Разделите работу и изолируйте окружения.','Внимание|Проверьте, хватает ли времени на разбор и приёмку.'],
 2:['Исследовать|Сначала прочитайте код и тесты.','Обсудить|Определите, у кого есть право принять решение.','Спланировать|Вернитесь к обсуждению, если предпосылка неверна.','Реализовать|Внесите минимальное изменение.','Проверить|При провале вернитесь к реализации.','Зафиксировать|Проверьте состав изменений перед коммитом.'],
 3:['Изменение|Уточните ожидаемое поведение.','Проверка|Запустите тест и прочитайте код возврата.','Ошибка|Изучите вывод и вернитесь к изменению.','Успех|Покажите доказательства и остановитесь.'],
 4:['Поправка|Что было неверно?','Память|Зафиксируйте правило, причину и применение.','Урок|Обобщите повторяющийся случай.','AGENTS.md|Добавьте обязательное правило проекта.','Проверка|Автоматизируйте однозначное условие.'],
 5:['S2–S5|Независимые изменения можно интегрировать отдельно.','S1 + S6|Фильтр и проверка данных предшествуют C1.','C1 → C2|Согласуйте теги до новой версии формата.','S7|Уточните расплывчатую задачу и разделите её.'],
 6:['План|Запустите работу из репозитория координации.','Worktree|Выполняйте изменение в своей рабочей копии.','PR|Откройте запрос изменений после проверки.','Ревью|Новая сессия независимо изучает результат.','База знаний|Сохраните решение и основание.'],
 7:['Замысел|Зафиксируйте цель PR.','Рецензенты|Дайте задание независимым сессиям.','Журнал|Распределите замечания по решениям.','Повтор|Проверьте исправленную версию.','Решение|При убывающей отдаче завершите проверку человеческим решением.'],
 9:['Очередь|Человек выбирает задачу.','План|Агент планирует, человек утверждает.','Готово к работе|Человек разрешает реализацию.','Разработка|Агент готовит PR.','Ревью|При замечаниях вернитесь к разработке.','Завершено|Человек выполняет слияние.'],
 10:['Старт|Измерьте текущий результат.','Неделя 1|Контекст проекта.','Неделя 2|Проверки.','Неделя 3|Параллельная работа.','Неделя 4|Ревью и затраты.','Итоги|Сопоставьте с начальным измерением.'],
 '-1':['Сигналы|Соберите сообщения, встречи и заметки.','Приоритеты|Обновите список главных задач.','Цели|Подготовьте поручения.','Работа|Запустите отдельные сессии.','Проверка|Изучите результаты.','Обновление|Запишите, что произошло, и повторите цикл.']
};
function article(){
 let intro=part==='lab'?'<div class="panel"><small>Перед практикой</small><p>Откройте <a href="#shelf">проект Shelf</a> и <a href="#issues">список задач</a>. Сценарий авторов может требовать GitHub и сетевого агента. Команды для Bash выполняйте в Git Bash или WSL. Для опытов используйте отдельную копию проекта. Примеры в видео могут отличаться от задания. При выполнении работы ориентируйтесь на условия ниже.</p>'+ext('https://agenticengineeracademy.ai/modulo/'+pad(num)+'/lab','Лабораторная в академии')+'</div>':'';
 return intro+'<p class="hint">'+(state.lang?'English · The Agile Monkeys and contributors':'Русская редакция · английский оригинал доступен по кнопке RU → EN')+'</p><article class="article">'+pages[id][state.lang]+'</article>'+(num>=0?footer(part==='lesson'?'lab':part==='lab'?'codex':'lesson'):'<p><a href="#library">← Все справочники</a></p>')
}
function enhance(){
 if(pages[id]&&!state.lang){
  const src=document.createElement('template');src.innerHTML=pages[id][1];
  for(let tag of ['p','h2','h3','h4','li','td','th']){
   let original=src.content.querySelectorAll(tag),translated=$$('.article '+tag).filter(x=>!x.closest('.translation'));
   if(original.length===translated.length)translated.forEach((el,i)=>{if(original[i].textContent!==el.textContent)el.title=original[i].textContent})
  }
 }
 $$('.article table').forEach(t=>{let div=document.createElement('div');div.className='tablewrap';t.before(div);div.append(t)});
 $$('pre').forEach(pre=>{pre.insertAdjacentHTML('beforebegin','<div class="copybar"><button class="copy">Копировать</button></div>')});
 $$('.todo').forEach((el,i)=>{let k=id+':'+i;el.insertAdjacentHTML('afterbegin','<input type="checkbox" aria-label="Отметить пункт" '+(state.check[k]?'checked':'')+'>');el.firstChild.onchange=e=>{state.check[k]=e.target.checked;save()}});
 let hs=$$('.article h2');if(hs.length>2){$('.article').insertAdjacentHTML('beforebegin','<details class="toc"><summary>В этом разделе · '+hs.length+'</summary>'+hs.map(h=>'<a href="#'+id+'~'+encodeURIComponent(h.id)+'">'+esc(h.textContent)+'</a>').join('')+'</details>')}
 $$('.diagram').forEach(d=>{let steps=(flows[num]||flows[-1]).map(x=>x.split('|'));d.innerHTML='<small>Интерактивная схема · выберите этап</small><div class="flow">'+steps.map(x=>'<button>'+x[0]+'</button>').join(' → ')+'</div><p></p>';d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{d.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b));d.querySelector('p').textContent=steps[i][1]});d.querySelector('button').click()})
}
function time(t){return Math.floor(t/60)+':'+pad(Math.floor(t%60))}
function video(){
 const list=movies.filter(x=>+x.m===num),m=list.find(x=>x.key===state.video[num])||list[0],k=m.key;
 $('#section').innerHTML='<div class="media"><div class="player"><video controls playsinline preload="metadata" src="media/'+k+'.mp4"></video><div class="actions"><span class="hint">Субтитры</span><button data-sub="0">RU</button><button data-sub="1">EN</button><button data-sub="2">Выкл.</button></div><h3>'+esc(state.lang?m.title:m.ru)+'</h3>'+ext('https://agenticengineeracademy.ai/modulo/'+m.m+'/video/'+m.n,'Оригинал в академии')+'</div><div class="playlist">'+list.map(x=>'<button class="'+(k===x.key?'current':'')+'" data-key="'+x.key+'"><span>'+(state.played[x.key]?'✓':pad(x.n))+'</span>'+esc(state.lang?x.title:x.ru)+'</button>').join('')+'</div></div><h2>Расшифровка</h2><p class="hint">Нажмите на реплику для перехода. Звук оригинальный. Русские субтитры можно сверить с английскими.</p><div class="transcript"></div>'+footer('lab');
 const v=$('video'),tracks=[0,1].map(i=>{let track=v.addTextTrack('subtitles',i?'English':'Русский',i?'en':'ru');track.mode='hidden';for(let c of m.captions)track.addCue(new VTTCue(c[0],c[1],c[2+i]));return track});
 function language(i){
  state.sub=i;save();tracks.forEach((t,j)=>t.mode=i===j?'showing':'disabled');
  $$('[data-sub]').forEach((b,j)=>b.classList.toggle('selected',j===i));
  $('.transcript').innerHTML=m.captions.map(c=>'<button class="cue" data-time="'+c[0]+'"><b>'+time(c[0])+'</b>'+esc(c[2+(i===2?state.lang:i)])+'</button>').join('');
  $$('.cue').forEach(b=>b.onclick=()=>{v.currentTime=+b.dataset.time;v.play().catch(()=>toast('Нажмите ▶ в плеере'))})
 }
 language(state.sub);
 $$('[data-sub]').forEach(b=>b.onclick=()=>language(+b.dataset.sub));
 $$('[data-key]').forEach(b=>b.onclick=()=>{state.video[num]=b.dataset.key;save();video()});
 v.onloadedmetadata=()=>{if(state.positions[k]&&state.positions[k]<v.duration-1)v.currentTime=state.positions[k]};
 v.ontimeupdate=()=>{if(v.currentTime>0&&Math.abs((state.positions[k]||0)-v.currentTime)>1){state.positions[k]=v.currentTime;save()}if(!v.isConnected)return;let j=m.captions.findIndex(c=>v.currentTime>=c[0]&&v.currentTime<c[1]);$$('.cue').forEach((b,i)=>b.classList.toggle('current',i===j))};
 v.onended=()=>{state.played[k]=true;state.positions[k]=0;save();if(v.isConnected)$('.playlist .current span').textContent='✓'};
 v.onerror=()=>toast('Не удалось открыть '+k+'.mp4');
}
function about(){
 return '<h1>О курсе и прогрессе</h1><div class="panel"><small>Личный результат</small><h2>'+modules.filter((_,i)=>count(i)===3).length+' из 11 модулей</h2><p>За каждый модуль засчитываются урок, практика и тест. Урок и работу отмечайте самостоятельно. Тест засчитывается за два верных ответа. Чтение и видео можно проходить в любом порядке.</p><p>'+(storage?'Отметки, заметки и позиция чтения хранятся в этом профиле браузера. Перед переносом папки экспортируйте их.':'Хранилище недоступно! Сохраните прогресс в файл.')+'</p><div class="actions"><button id="export" class="primary">Экспорт прогресса</button><button id="import">Импорт из JSON</button><input id="file" type="file" accept=".json" hidden></div></div><h2>Как заниматься</h2><p>Открывайте index.html в одном профиле браузера. Выберите модуль и изучите теорию или видео. Вкладка «Чтение» содержит дополнительное авторское изложение для модулей 01–10. Практика с облачным агентом, GitHub и сдача заданий на сайте требуют подключения. С академией прогресс не синхронизируется.</p><p>Учебная копия проекта находится в <code>practice/shelf</code>, исходные данные — в <code>practice</code>. В папке <code>original</code> сохранены неизменённые материалы репозитория. Примеры команд относятся к учебной среде. Проверяйте пути и разрешения перед запуском. Не записывайте секреты в заметки.</p><h2>Авторы и лицензии</h2><p>'+ext('https://github.com/theam/agentic-engineering-101','Agentic Engineering 101 by The Agile Monkeys and contributors')+'. Тексты и исходные схемы — '+ext('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+', программный код — <a href="LICENSE-CODE">MIT</a>. <a href="LICENSE">Лицензия руководства</a>.</p><p>В этой редакции добавлены русский текст после редактирования чернового перевода Argos EN→RU, обзоры, интерактивные схемы, практические запросы Codex и тесты. Обозначения в технических фрагментах могут переводиться неточно. Оригинал доступен через переключатель языка. Вопросы тестов и прогресс независимы от академии.</p><p>Видео и исходные английские субтитры — '+ext('https://agenticengineeracademy.ai/academy','Agentic Engineer Academy')+'. Русские субтитры созданы для локального просмотра. Лицензия текста не распространяется автоматически на видео.</p>'
}
function transfer(){
 $('#export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,state},null,2)],{type:'application/json'}));a.download='AE101-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
 $('#import').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{try{
  const obj=JSON.parse(await e.target.files[0].text()),v=obj.state;
  if(obj.version!==1||![0,1].includes(v.lang)||![0,1,2].includes(v.sub)||!['done','notes','check','scroll','answers','positions','played','video'].every(x=>v[x]&&typeof v[x]==='object')||Object.values(v.answers).some(x=>!Array.isArray(x))||Object.values(v.notes).some(x=>typeof x!=='string'))throw Error();
  if(confirm('Заменить текущий прогресс и заметки данными из файла?')){state=v;save();render();toast('Прогресс восстановлен')}
 }catch{toast('Не удалось прочитать файл прогресса')}}
}
function render(){
 clearTimeout(scrollTimer);opening=true;document.body.classList.remove('open');$('#modal').close();
 let [page,anchor]=location.hash.slice(1).split('~');id=page||state.last||'00-start';
 if(!(Object.hasOwn(pages,id)||['about','library'].includes(id)||/^(0\d|10)-(start|codex|test|video)$/.test(id)))id='00-start';
 num=/^\d\d-/.test(id)?+id.slice(0,2):-1;part=id.slice(3);mod=modules[num];
 if(!location.hash)history.replaceState(null,'','#'+id);
 if(num>=0||resources[id])state.last=id;
 save();navigation();document.title=title(id)+' · AE 101';$('#crumb').textContent=mod?'Модуль '+pad(num)+' / 10':'Agentic Engineering 101';
 let top=mod?'<div class="over">'+level(num)+'　/　'+(+mod.a + +mod.b)+' мин　/　'+count(num)+' из 3</div><h1>'+esc(state.lang?mod.en:mod.title)+'</h1><div class="tabs">'+Object.entries(labels).filter(([k])=>num||k!=='read').map(([k,label])=>'<a class="'+(k===part?'active':'')+'" href="'+path(k)+'">'+label+(state.done[pad(num)+'-'+k]?' ✓':'')+'</a>').join('')+'</div>':resources[id]?'<a href="#library">← Справочники</a><h1>'+resources[id]+'</h1>':'';
 view.innerHTML=top+'<section id="section"></section>';
 if(part==='video')video();
 else $('#section').innerHTML=part==='start'?overview():part==='codex'?codex():part==='test'?quiz():id==='about'?about():id==='library'?'<h1>Справочники и Shelf</h1><div class="library">'+Object.entries(resources).map(([k,s],i)=>'<a class="card" href="#'+k+'"><small>'+pad(i+1)+'</small><strong>'+s+' ↗</strong></a>').join('')+'</div><h2>Практические материалы</h2><p>Папка рядом с учебником — <code>practice</code>. Для работы с заданиями сохраните исходную копию Shelf. <a href="practice/" target="_blank">Открыть папку</a></p>':article();
 enhance();if(id==='about')transfer();
 if($('#mark'))$('#mark').onclick=()=>{state.done[id]=!state.done[id];save();navigation();$('#mark').classList.toggle('ok',state.done[id]);$('#mark').classList.toggle('primary',!state.done[id]);$('#mark').textContent=state.done[id]?'✓ Пройдено · отменить':part==='lab'?'Практика выполнена':'Урок прочитан';$('.over').textContent=level(num)+'　/　'+(+mod.a + +mod.b)+' мин　/　'+count(num)+' из 3';$('.tabs .active').textContent=labels[part]+(state.done[id]?' ✓':'')};
 requestAnimationFrame(()=>{let target=anchor&&document.getElementById(decodeURIComponent(anchor));if(target)target.scrollIntoView();else scrollTo(0,state.scroll[id]||0);opening=false})
}
function popup(s,html){$('#modalTitle').textContent=s;$('#pop').innerHTML=html;$('#modal').showModal()}
$('#close').onclick=()=>$('#modal').close();
$('#note').onclick=()=>{popup('Заметки · '+title(id),'<textarea placeholder="Ваши наблюдения, вопросы и результаты"></textarea><p class="hint">Сохраняются автоматически в этом браузере.</p>');let area=$('textarea');area.value=state.notes[id]||'';area.oninput=()=>{state.notes[id]=area.value;save();navigation()};area.focus()};
let index;
function search(){
 popup('Поиск по курсу','<input type="search" placeholder="Тема, команда или фраза из видео"><div id="results"></div>');let box=$('[type=search]');box.focus();
 if(!index){
  index=[];const add=(k,s,v)=>index.push({k,s:s.replace(/\s+/g,' '),v});
  for(let [k,pair] of Object.entries(pages)){let div=document.createElement('div');div.innerHTML=pair.join(' ');add(k,title(k)+' '+div.textContent)}
  modules.forEach((m,i)=>{add(pad(i)+'-start',m.title+' '+m.en+' '+m.intro+' '+m.steps.join(' '));add(pad(i)+'-codex',m.prompt)});
  movies.forEach(x=>add(x.m+'-video',x.ru+' '+x.title+' '+x.captions.map(c=>c.slice(2).join(' ')).join(' '),x.key))
 }
 box.oninput=()=>{let q=box.value.trim().toLowerCase(),out=[];if(q)for(let {k,s,v} of index){let pos=s.toLowerCase().indexOf(q);if(pos!==-1)out.push('<a class="hit" href="#'+k+'" data-movie="'+(v||'')+'">'+esc(title(k))+(v?' · '+v:'')+'<span>…'+esc(s.slice(Math.max(0,pos-45),pos+q.length+85))+'…</span></a>')};$('#results').innerHTML=q?'<small>Найдено разделов · '+out.length+'</small>'+out.join(''):''};
 $('#results').onclick=e=>{let a=e.target.closest('a');if(!a)return;if(a.dataset.movie)state.video[+a.dataset.movie.slice(0,2)]=a.dataset.movie;$('#modal').close();if(a.hash===location.hash)render()}
}
$('#find').onclick=search;
$('#lang').onclick=()=>{
 let h=$$('.article h2,.article h3').filter(t=>t.getBoundingClientRect().top<=100).pop();
 let delta=h?.getBoundingClientRect().top;
 state.lang=1-state.lang;save();render();
 if(h)requestAnimationFrame(()=>{let el=document.getElementById(h.id);if(el)scrollBy(0,el.getBoundingClientRect().top-delta)})
};
$('#menu').onclick=()=>document.body.classList.toggle('open');
document.addEventListener('click',e=>{if(!e.target.closest('aside,#menu')||e.target.closest('aside a'))document.body.classList.remove('open')});
view.onclick=async e=>{
 let b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('copy')){let s=b.parentNode.nextElementSibling.textContent;try{await navigator.clipboard.writeText(s);toast('Скопировано')}catch{popup('Скопируйте текст','<textarea readonly></textarea>');$('textarea').value=s;$('textarea').select()}}
 if(b.dataset.q!==undefined){(state.answers[id]??=[])[+b.dataset.q]=+b.dataset.j;$('#section').innerHTML=quiz();$('.over').textContent=level(num)+'　/　'+(+mod.a + +mod.b)+' мин　/　'+count(num)+' из 3';$('.tabs .active').textContent='Тест'+(state.done[id]?' ✓':'')}
};
document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.code==='KeyK'){e.preventDefault();search()}if(e.key==='Escape')document.body.classList.remove('open')});
history.scrollRestoration='manual';
window.addEventListener('scroll',()=>{if(opening)return;state.scroll[id]=scrollY;clearTimeout(scrollTimer);scrollTimer=setTimeout(save,200)});
window.addEventListener('pagehide',save);window.addEventListener('hashchange',render);render();
