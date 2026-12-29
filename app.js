'use strict';

const root = document.querySelector('#app');
const dialog = document.querySelector('#viewer');
const data = window.weekData;
const groups = data.collections;
const house='assets/facade.png',plan='assets/floor.png';
function shot(src,size=[1536,1024]){return {src,size,box:[0,0,1,1]}}
const features={scenes:{street:{wide:shot(house),portrait:shot('assets/tall.png',[852,1846])},floor:{wide:shot(plan),portrait:shot(plan)}},intros:{
 bricks:'Кто-то впервые вышел на пробежку зимой. Кто-то нашёл десять минут на себя. А когда вы принесли в чат дневной свет, вместо подоконника с фиалкой у нас выросла целая оранжерея. Спасибо за каждый кирпичик. Дом готов!',
 talks:'Здесь подают чай и мандариновое какао с подожжённым розмарином. Устраивайся в кресле. Вспомним, что светилось в самый длинный вечер года, а потом попробуем угадать сезонку на вкус.',
 light:'Прораб рассчитывал на одну фиалку. А вы поймали солнце в парке, за окном и даже на тарелке. Пришлось пристраивать оранжерею!',
 pets:'За стройкой присматривал прораб. За ковриками, кажется, тоже. По следам лап можно восстановить почти всю сезонку.',
 care:'Сауна, вечер с сериалом или несколько минут под ёлкой. Иногда лучший план на сегодня — выдохнуть и никуда не спешить.',
 walk:'Кто-то гулял по морозу, кто-то закрыл год в беговом клубе. А кто-то впервые решился на зимнюю пробежку. Выходим с вами за порог.',
 trainer:'Помнишь игру Вестника? Листай три полоски по отдельности или доверься случаю. Ниже — версии, которые уже собрал чат.',
 workouts:'Утроворк для шеи, йога с Таней, лучник с Дашей и Дмитрием Руслановичем. А под занавес развернули коврики ради новогодней тренировки.',
 dances:'Дресс-код домашний. Партнёра можно выбрать любого. Например, динозаврика. А можно просто включить танцеворк и посмотреть, что получится.',
 radio:'Поставь пластинку. В этот раз к Тасе в эфир дозвонился сам чат, а история Ани получила отдельный выпуск.',
 table:'В первых рядах лазанья, голубцы и мандариновый пирог. Подвинь стул поближе, здесь хватит места для всех.',
 coffee:'Четверг в этом доме узнают по запаху корицы. Смотрим, что наливали в любимые кружки и что подавали к ним.',
 waffles:'У этой чудо-вафельницы из коробки с вау-кирпичом ничего не прилипает. Начинаем с кабачковых вафель и идём дальше по любимым завтракам чата.',
 recipes:'Паста из перцев, любимые блюда семьи и тот самый авторский рецепт Наташи. Без пошаговой видеоинструкции здесь никак.',
 party:'Ёлки наряжены, гирлянды горят. На посиделочном корпоративе вспоминаем сезонку в трёх словах и выясняем, что рассказал бы о нас коврик.',
 battle:'Всё началось с вопроса о новогоднем столе. А потом выяснилось, что два главных претендента в список вообще не попали. Выбирай по одному блюду в каждом раунде и сравнивай свой выбор с чатом.',
 magazine:'Катя напомнила чату, что пора послушать Радио Таси. Кто-то тут же вспомнил про родительский чат, а Лена взялась за расследование. Так вышел девятый номер.',
 books:'Даша пообещала подборку зимних книг, если её плейлист наберёт один лайк. Чат справился. На полке теперь десять книг, а под ней — подарок от тайного Санты.',
 results:'«Я шла сюда за спортом, а оказалась дома», — написала в чате Raspberry boo. Оказалось, на ёлку можно повесить телефон и сделать всю тренировку, а движения с танцеворка пригодятся на корпоративе.',
 film:'В программе финальные пятничные сплетни и история о том, как Женя и Лена собрались захватить мир. Сначала спортивный, конечно.',
 bingo:'Таня Любимцева зашифровала в картинках 25 человек из чата. Узнаёшь кого-то? Нажми на его картинку. Повторное нажатие снимет отметку.'
}};
const rooms={
 bistro:{name:'Бистро',x:27,y:26,points:[['recipes','Рецепты',49,44],['waffles','Вафельница',85,57],['coffee','Кофе с корицей',34,65],['table','Общий стол',49,83],['battle','Битва салатов',63,62]]},
 movement:{name:'Зал движения',x:71,y:26,points:[['dances','Танцы',50,22],['trainer','Собери тренера',16,41],['radio','Радио Тася',86,51],['workouts','Наши тренировки',32,73]]},
 green:{name:'Оранжерея',x:27,y:62,points:[['light','Дневной свет',46,30],['talks','Разговоры на веранде',82,69],['care','Выдохнуть',20,61],['pets','Прораб и компания',67,53],['walk','На прогулку',46,83]]},
 fireside:{name:'Каминная',x:72,y:62,points:[['party','У ёлки',12,34],['gifts','Подарки',12,50],['bingo','Бинго чата',27,62],['quiz','Кто это сказал?',49,55],['film','Кинозал',86,52],['results','Наши итоги',87,27],['magazine','Ненаучный журнал',57,84],['books','Книги Даши',87,67]]}
};
const albums={};
for(const [id,r] of Object.entries(rooms)){
 r.photo=id;for(const [to,label] of r.points)albums[to]=[label,r.name,id];
}
let opened=false;
function legacy(id){
 const f=ns('iframe','legacy');f.title=id==='first'?'Первый этаж':'Второй этаж';f.src=id+'/inside.html#floor';
 const receive=e=>{if(e.source===f.contentWindow&&e.data==='winter:home')location.hash='home'};
 window.addEventListener('message',receive);cleanup=()=>window.removeEventListener('message',receive);root.append(f);
}
function ceremony(s,box){
 if(opened)return;
 const wrap=ns('div','ceremony'),strip=ns('div','strip');
 const cut=button('','cut',open);
 cut.append(ns('span','scissors','✂'),ns('span','','Перерезать ленту'));
 const left=ns('div','satin left'),right=ns('div','satin right');
 const welcome=ns('div','ribbon-title','С новосельем!');
 strip.append(left,right,cut);wrap.append(welcome,strip);s.append(wrap);box.inert=true;s.classList.add('waiting');
 function open(){
  if(opened)return;opened=true;cut.disabled=true;box.inert=false;s.classList.remove('waiting');s.classList.add('celebrate');
  if(!matchMedia(qMusic).matches){
   for(let i=0;i<82;i++){
    const dot=ns('i','confetti');dot.style.background=['#fddb72','#fdf7df','#ebfa89','#ff4154','#cea7ff'][i%5];
    wrap.append(dot);const flip=i%2?1:-1,x=(3+Math.random()*56)*flip;
    dot.animate([{transform:'scale(.1)'},{transform:'translate('+x*.69+'vw,-'+(12+Math.random()*60)+'vh) rotate('+i*23+'deg)',offset:.42},{transform:'translate('+x+'vw,58vh) rotate('+i*55+'deg)',opacity:0}],{duration:1250+Math.random()*940,delay:170+Math.random()*150,easing:'ease-out',fill:'both'});
   }
  }
  setTimeout(()=>{wrap.remove();},matchMedia(qMusic).matches?0:2550);
  box.querySelector('.entrance').focus({preventScroll:true});
 }
}
const ns = (tag, cls, text) => {
  const item=document.createElement(tag);
  if(cls) item.className=cls;
  if(text !== undefined && text !== null) item.textContent=text;
  return item;
};
function button(text, cls, callback) {
  const b=ns('button',cls,text);b.type='button';b.addEventListener('click',callback);return b;
}
function anchor(text,url,cls) {
  const a=ns('a',cls,text);a.href=url;return a;
}
function external(text,url,cls) {
  const a=anchor(text,url,cls);a.target='_blank';a.rel='noopener noreferrer';return a;
}
function image(src,alt='',cls='',lazy=false) {
  const i=ns('img',cls);i.src=src;i.alt=alt;if(lazy)i.loading='lazy';i.decoding='async';return i;
}
function head(text,cls='') {
  const h=ns('h1',cls,text);h.tabIndex=-1;return h;
}
function inflect(n,one,two,many) {return n%10===1 && n%100!==11?one:n%10>=2 && n%10<=4 && !(n%100>=12 && n%100<=14)?two:many;}
function back(target,label='Назад') {return anchor(label,'#'+target,'back');}
let cleanup=()=>{};
let lastRoute='';
const jingle=new Audio('assets/jingle.mp3');
jingle.preload='auto';
const qMusic='(prefers-reduced-motion: reduce)';
function silentMedia(parent) {parent.querySelectorAll('audio,video').forEach(el=>el.pause());}
function warmPanorama(id){
  const scene=features.scenes[id],mode=id!=='floor'&&matchMedia('(max-aspect-ratio:1/1)').matches?'portrait':'wide';
  const link=ns('link');link.rel='preload';link.as='image';link.href=scene[mode].src;
  if(!Array.from(document.querySelectorAll('link[rel="preload"]')).some(node=>node.href===link.href))document.head.append(link);
}
function frame(className,photo,alt,source='',name='') {
  const s=ns('section','scene scene-loading '+className);
  s.style.setProperty('--scene','url("'+photo+'")');
  const box=ns('div','scene-image');
  const view=ns('div','scene-pan');
  const art=features.scenes?.[className];
  if(art){
    const panorama=ns('div','panorama'), picture=ns('picture','panorama-art');
    const portrait=document.createElement('source');portrait.media='(max-aspect-ratio: 1/1)';portrait.srcset=art.portrait.src;
    const illustration=ns('img','full-art');illustration.alt=alt;illustration.decoding='async';illustration.fetchPriority='high';
    if(className!=='floor')picture.append(portrait);picture.append(illustration);illustration.src=art.wide.src;panorama.append(picture,box);view.append(panorama);
    for(const mode of ['portrait','wide']){
      const shot=art[mode];
      panorama.style.setProperty('--'+mode+'-vw',shot.size[0]/shot.size[1]*100+'dvh');
      panorama.style.setProperty('--'+mode+'-ratio',shot.size[0]+' / '+shot.size[1]);
      for(const [index,axis] of ['left','top','width','height'].entries()){
        panorama.style.setProperty('--'+mode+'-'+axis,shot.box[index]*100+'%');
      }
    }
  }else{
    box.append(image(photo,alt,'full-art'));view.append(box);
  }

  s.append(view);
  if(source)s.append(back(source));
  if(name)s.append(head(name,'scene-title'));
  const status=ns('p','scene-loading-note','Загружаем…');
  status.setAttribute('role','status');s.append(status);
  const pictures=Array.from(s.querySelectorAll('img'));
  Promise.allSettled(pictures.map(picture=>picture.decode())).then(()=>{
    s.classList.remove('scene-loading');status.remove();
  });
  return [s,box];
}
function mark(label,to,x,y,extra=''){
  const a=anchor(label,'#'+to,'marker '+extra);
  if(Object.hasOwn(rooms,to)){
    const preload=()=>{
      const src='assets/'+rooms[to].photo+'.png';
      if(Array.from(document.querySelectorAll('link[rel="preload"]')).some(link=>link.getAttribute('href')===src))return;
      const link=ns('link');link.rel='preload';link.as='image';link.href=src;document.head.append(link);
    };
    a.addEventListener('pointerenter',preload,{once:true});a.addEventListener('focus',preload,{once:true});
  }

  a.style.setProperty('--x',x+'%');a.style.setProperty('--y',y+'%');return a;
}
function intro(){
  const s=ns('section','intro-screen');
  const identity=head('','intro-logo');
  identity.append(image('assets/reality-logo-sharp.svg','Зимнее реалити #SEKTA'));
  const season=ns('p','intro-week','Финал реалити');
  const controls=ns('div','intro-actions');
  const advance=()=>{location.hash='bricks';};
  const skip=button('Дальше','ghost',advance);
  let live=true,playing=false;
  async function play(){
    if(!live||playing)return;
    try{await jingle.play();if(!live){jingle.pause();return;}playing=true;s.classList.add('is-playing');sound.textContent='Выключить звук';}
    catch{s.classList.add('needs-tap');sound.textContent='Включить джингл';}
  }
  const sound=button('Включить джингл','primary sound',()=>{
    if(playing){jingle.muted=!jingle.muted;sound.textContent=jingle.muted?'Включить звук':'Выключить звук';}
    else play();
  });
  const sceneTap=e=>{if(!e.target.closest('button,a')){if(!playing)play();else advance();}};
  s.addEventListener('click',sceneTap);
  controls.append(sound,skip);s.append(season,identity,controls);root.append(s);
  const completed=()=>{if(live)advance();};jingle.muted=false;jingle.currentTime=0;
  jingle.addEventListener('ended',completed);
  const start=setTimeout(play,2000);
  cleanup=()=>{live=false;clearTimeout(start);jingle.removeEventListener('ended',completed);jingle.pause();};
}
function brickScreen(){
  warmPanorama('street');
  const s=ns('section','brick-screen'), inner=ns('div','brick-copy');
  s.append(back('intro'));
  const n=window.weekBricks.total;
  const h=head('На финише чат собрал');
  h.append(ns('strong','brick-count',String(n)),ns('span','brick-word',inflect(n,'кирпич','кирпича','кирпичей')));
  const note=ns('p','brick-note',features.intros.bricks);
  const all=ns('div','all-total');all.append(ns('span','','За всё реалити'),ns('strong','',String(window.weekBricks.overall).replace(/^(\d)(?=\d{3}$)/,'$1 ')+' '+inflect(window.weekBricks.overall,'кирпич','кирпича','кирпичей')));
  inner.append(h,note,anchor('Посмотреть дом','#home','primary forward'),all);s.append(inner);root.append(s);
}
function facade(){
 warmPanorama('floor');
 const [s,box]=frame('street',house,'Наш дом в горах. На крыше теперь оранжерея и каминная. Слева парковка, справа горка в бассейн.','bricks');
 s.prepend(head('Наш зимний дом','sr-only'));
 box.append(mark('Третий этаж','floor',49.5,20,'entrance'),mark('Второй этаж','second',49.5,42),mark('Первый этаж','first',49.5,63));
 const egg=button('','parking',()=>toggle(!egg.classList.contains('pinned')));
 egg.setAttribute('aria-label','Парковка и география секты');egg.setAttribute('aria-expanded','false');
 const text=ns('aside','little-story');text.hidden=true;text.id='geography';
 egg.setAttribute('aria-controls',text.id);
 const photo=groups.parking[0],close=button('×','story-close',dismiss);
 close.setAttribute('aria-label','Закрыть карточку');
 text.append(close,image(photo.media[0].src,'Проект парковки Лены'),
   ns('strong','','«Велосипедную не забудь! 🤪»'),
   ns('p','','Лена показала проект парковки, Нюшка напомнила про велосипеды. Так Лена, сама того не зная, принесла нашему дому вау-кирпич и целую парковку!'),
   ns('h2','','География секты'),
   ns('p','','А ещё Лена предложила сделать карту. Вы вписали свои города в табличку, и Raspberry собрала всех на одной карте. Вдруг в соседнем доме тоже ищут компанию для прогулки, тренировки или кофе?'),
   external('Кто рядом со мной? ↗','https://karta-uchastnikov-rj3qb2.rubychicory2048.chatgpt.site/','primary'),
   external('Добавить свой адрес ↗','https://docs.google.com/spreadsheets/d/19IZXy2JP0OvXyN9d6GXTMC2n2h37IhOtvw3GEPeoEMI/edit?usp=sharing','ghost address-link'));
 let timer;
 function toggle(on,pin=on){clearTimeout(timer);egg.classList.toggle('pinned',pin);text.hidden=!on;egg.setAttribute('aria-expanded',String(on))}
 function dismiss(){toggle(false);egg.focus({preventScroll:true})}
 function leave(){if(!egg.classList.contains('pinned'))timer=setTimeout(()=>toggle(false),560)}
 egg.onpointerenter=e=>{if(e.pointerType==='mouse'&&text.hidden&&matchMedia('(min-width: 700px)').matches)toggle(true,false);else clearTimeout(timer)};
 egg.onpointerleave=leave;text.onpointerenter=()=>clearTimeout(timer);text.onpointerleave=leave;
 text.onfocusin=()=>toggle(true,true);
 s.addEventListener('keydown',e=>{if(e.key==='Escape'&&!text.hidden)dismiss()});
 box.append(egg);s.append(text);
 function outside(e){if(!egg.contains(e.target)&&!text.contains(e.target))toggle(false)}
 s.addEventListener('pointerdown',outside);s.addEventListener('focusin',outside);
 root.append(s);ceremony(s,box);
}

function map(){
  const [s,box]=frame('floor',plan,'Слева бистро и оранжерея, справа зал движения и каминная.','home','Третий этаж');
  for(const [id,r] of Object.entries(rooms)){
    const pin=mark(r.name,id,r.x,r.y);pin.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||matchMedia(qMusic).matches)return;
      e.preventDefault();
      const subject=box.closest('.panorama')||box, area=subject.getBoundingClientRect(), point=pin.getBoundingClientRect();
      subject.style.transformOrigin=(point.left+point.width/2-area.left)+'px '+(point.top+point.height/2-area.top)+'px';
      const zoom=subject.animate([{scale:'1',opacity:1},{scale:'1.22',opacity:.8}],{duration:280,easing:'ease-in',fill:'forwards'});
      zoom.onfinish=()=>{if(box.isConnected)location.hash=id;};
    });box.append(pin);
  }
  const indices=ns('nav','map-index');indices.setAttribute('aria-label','Комнаты третьего этажа');
  Object.entries(rooms).forEach(([id,r])=>indices.append(anchor(r.name,'#'+id,'map-link')));
  s.append(indices);root.append(s);
}
function room(id){
  const r=rooms[id];const [s,box]=frame('inside room-'+id,'assets/'+r.photo+'.png',r.name+' зимнего дома.','floor',r.name);
  const pinLayer=box;
  
  for(const [to,label,x,y] of r.points)pinLayer.append(mark(label,to,x,y,to==='workouts'?'room-entry':''));
  if(r.points.length>1){
    s.classList.add('many-objects');const actions=ns('nav','room-actions');
    actions.setAttribute('aria-label','Предметы в комнате');
    if(id==='fireside'){
      const labels=new Map(r.points.map(([to,label])=>[to,label]));
      for(const row of [['party','gifts','results','magazine'],['film','bingo','books','quiz']]){
        const line=ns('div','fire-links');
        for(const to of row)line.append(anchor(labels.get(to),'#'+to,'map-link'));
        actions.append(line);
      }
    }else for(const [to,label] of r.points)actions.append(anchor(label,'#'+to,'map-link'));
    s.append(actions);
  }
  root.append(s);
  let viewportWidth=0;
  const align=()=>{
    if(!s.isConnected || viewportWidth===s.clientWidth)return;
    viewportWidth=s.clientWidth;
    if(!matchMedia('(max-aspect-ratio:1/1)').matches)return;
    const scroller=s.querySelector('.scene-pan');
    const focus=({movement:.436,bistro:.49,green:.558,fireside:.492})[id];
    scroller.scrollLeft=box.clientWidth*focus-scroller.clientWidth/2;
  };
  const scroller=s.querySelector('.scene-pan');
  const observer=new IntersectionObserver(changes=>{for(const c of changes)c.target.classList.toggle('crossing',c.intersectionRatio<.98)},{root:scroller,threshold:[.98]});
  box.querySelectorAll('.marker').forEach(m=>observer.observe(m));align();requestAnimationFrame(align);window.addEventListener('resize',align);
  cleanup=()=>{observer.disconnect();window.removeEventListener('resize',align)};
}
function replaceHash(route,params){
  const q=params.toString();history.replaceState(null,'','#'+route+(q?'?'+q:''));lastRoute=location.hash;
}
function meta(p){return p.author||'';}
function closeViewer(){if(dialog.open)dialog.close();}
dialog.addEventListener('close',()=>{silentMedia(dialog);dialog.replaceChildren();});
dialog.addEventListener('click',e=>{if(e.target===dialog)closeViewer();});
function player(media,label){
  const el=ns(media.kind==='audio'?'audio':'video',media.round?'round-player':'');
  el.controls=true;el.playsInline=true;el.preload=media.kind==='video'?'none':'metadata';el.src=media.src;if(media.poster && media.kind==='video')el.poster=media.poster;
  el.setAttribute('aria-label',label);
  el.addEventListener('play',()=>{document.querySelectorAll('video,audio').forEach(other=>{if(other!==el)other.pause();});});return el;
}
function showItem(item,group,neighbours){
  silentMedia(dialog);dialog.replaceChildren();
  const panel=ns('article','viewer-content');panel.append(button('Закрыть','close',closeViewer));
  const h=ns('h2','',item.title && item.title!==item.author ? item.title:item.author || albums[group]?.[0] || 'Из чата');
  panel.append(h);
  const m=meta(item);if(m && h.textContent!==m)panel.append(ns('p','byline',m));
  if(group!=='talks' && group!=='shelf' && group!=='finds' && item.parentText && (item.text||'').trim().length<135){
    const context=ns('details','responses');
    context.append(ns('summary','','На что отвечали'),ns('p','full-text',item.parentText));panel.append(context);
  }
  if(item.collage && item.media.length>1)panel.append(image(item.collage.src,'Коллаж всех фотографий из сообщения'));
  for(const [i,media] of item.media.entries()){
    if(media.kind==='photo')panel.append(image(media.src,'Фото '+(i+1)+(item.author?' · '+item.author:''),'',i>0));
    else panel.append(player(media,item.title||item.author||'Запись из чата'));
  }
  if(item.text)panel.append(ns('p','full-text',item.text));
  if(item.links?.length)productLinks(panel,item);
  if(item.thread?.length){
    panel.append(ns('h3','thread-title','Из переписки'));
    item.thread.forEach(message=>panel.append(quote(message)));
  }
  
  if(neighbours){
    const nav=ns('nav','viewer-nav');nav.setAttribute('aria-label','Листать истории');
    const prev=button('Предыдущая','quiet',()=>neighbours.open(neighbours.index-1));
    const next=button('Следующая','quiet',()=>neighbours.open(neighbours.index+1));
    prev.disabled=neighbours.index===0;next.disabled=neighbours.index===neighbours.total-1;
    nav.append(prev,ns('span','',(neighbours.index+1)+' / '+neighbours.total),next);panel.append(nav);
  }
  dialog.append(panel);if(!dialog.open)dialog.showModal();panel.scrollTop=0;dialog.scrollTop=0;panel.querySelector('.close').focus({preventScroll:true});
}
function card(item,group,onOpen){
  const b=button('','story-card',onOpen);
  const thumb=item.collage || item.media.find(m=>m.kind==='photo'||m.kind==='video'&&m.poster);
  const snippet=(item.text||'').replace(/\s+/g,' ').trim();
  if(thumb){
    const pic=ns('span','card-pic');pic.append(image(thumb.poster||thumb.src,'','',true));
    if(item.media.some(m=>m.kind==='video'))pic.append(ns('span','media-label','Видео'));
    else if(item.media.length>1)pic.append(ns('span','media-label',String(item.media.length)+' фото'));
    b.append(pic);
  } else b.classList.add('text-card');
  b.dataset.entry=item.id;
  if(meta(item))b.append(ns('span','card-meta',meta(item)));
  if((item.links?.length || group==='finds' || group==='recipes' || group==='press' || group==='run' || group==='dances' || group==='results') && item.title)b.append(ns('strong','card-title',item.title));
  if(group!=='tree' && snippet)b.append(ns('span','snippet',snippet));
  if(item.links?.length)b.append(ns('span','find-link-hint',group==='results'?'Блокнот к видео ↗':'Ссылка из чата ↗'));
  if(item.thread?.length)b.append(ns('span','thread-note','Ещё из переписки'));
  b.setAttribute('aria-label',[item.title,item.author].filter(Boolean).join(' · ') || 'Открыть историю');
  return b;
}
function productLinks(host,item){
  for(const entry of item.links||[]){
    try{
      const url=new URL(entry.url);
      if(['http:','https:'].includes(url.protocol))host.append(external((entry.label||url.hostname)+' ↗',url.href,'product-link'));
    }catch{continue;}
  }
}
function listing(host,items,group,params){
  const form=ns('div','tools'),label=ns('label','search');
  const input=ns('input');input.type='search';input.placeholder='Поиск';input.setAttribute('aria-label','Найти имя или слова из чата');input.value=params.get('q')||'';
  label.append(input);form.append(label);
  const select=ns('select');select.setAttribute('aria-label','Вид материалов');
  const types=[['all','Всё'],['photo','Фото'],['video','Видео'],['text','Только текст']];
  for(const [value,title] of types){
    if(value!=='all' && !items.some(p=>value==='text'?!p.media.length:p.media.some(m=>m.kind===value)))continue;
    const o=ns('option','',title);o.value=value;select.append(o);
  }
  if(select.options.length>2)form.append(select);
  select.value=Array.from(select.options).some(o=>o.value===params.get('type'))?params.get('type'):'all';
  const summary=ns('p','results');summary.setAttribute('aria-live','polite');
  const grid=ns('div','cards');host.append(form,summary,grid);
  const names={all:'Все',finish:'На финише',path:'Открытия',weeks:'Галочки'};
  const index=ns('div','mini-index');
  let section='all';
  if(group==='results'){
   section=Object.hasOwn(names,params.get('part'))?params.get('part'):'all';
   index.setAttribute('role','group');index.setAttribute('aria-label','Разделы итогов');
   for(const [key,name] of Object.entries(names)){
    const chip=button(name,'',()=>{section=key;paint()});chip.dataset.section=key;index.append(chip)
   }
   form.before(index)
  }
  function paint(){
    for(const chip of index.children)chip.setAttribute('aria-pressed',String(section===chip.dataset.section));
    const query=input.value.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
    const rows=items.filter(p=>{
      if(section!=='all' && p.part!==section)return false;
      if(![p.author,p.text,p.title,...(p.thread||[]).flatMap(m=>[m.text,m.author])].join(' ').toLocaleLowerCase('ru').replace(/ё/g,'е').includes(query))return false;
      if(select.value==='all')return true;
      return select.value==='text'?!p.media.length:p.media.some(m=>m.kind===select.value);
    });
    summary.textContent=rows.length?rows.length+' '+inflect(rows.length,'история','истории','историй'):'Ничего не нашлось. Попробуйте другое имя или слово.';
    const open=index=>showItem(rows[index],group,{index,total:rows.length,open});
    const cards=[];
    rows.forEach((entry,i)=>{
      if(group==='results' && entry.part!==rows[i-1]?.part && entry.part!=='finish'){
        const checkpoint=entry.part==='weeks';
        const title=ns('h2','part-title',checkpoint?'Вход по галочкам':'Что получилось по пути');
        if(checkpoint)title.append(ns('small','','Как прошла вторая неделя и с чем подошли к концу третьей. Кто-то отметил все тренировки, а у кого-то в трекер не поместился сноуборд.'));
        cards.push(title)
      }
      cards.push(card(entry,group,()=>open(i)));
    });
    grid.replaceChildren(...cards);
    const p=new URLSearchParams();if(input.value)p.set('q',input.value);if(select.value!=='all')p.set('type',select.value);
    if(section!=='all')p.set('part',section);if(params.get('via')==='quiz')p.set('via','quiz');replaceHash(group,p);
  }
  input.addEventListener('input',paint);select.addEventListener('change',paint);paint();
}

function radio(host,items){
  const ordered=[...items].sort((a,b)=>a.id-b.id);
  const rack=ns('div','records');
  for(const [index,item] of ordered.entries()){
    const row=ns('article','record');
    const src=item.media[0];
    const disc=ns('button','vinyl');disc.type='button';
    const number=['6','▶','А','7'][index],episode=item.title;
    disc.append(ns('span','disc-label',number));disc.setAttribute('aria-label','Включить пластинку. '+episode);disc.setAttribute('aria-pressed','false');
    const copy=ns('div','record-copy');copy.append(ns('h2','',episode));
    if(item.text)copy.append(ns('p','radio-note',item.text));
    if(src){
      const audio=player(src,episode);
      audio.addEventListener('play',()=>{row.classList.add('running');disc.setAttribute('aria-pressed','true');disc.setAttribute('aria-label','Пауза. '+episode);});
      audio.addEventListener('pause',()=>{row.classList.remove('running');disc.setAttribute('aria-pressed','false');disc.setAttribute('aria-label','Включить пластинку. '+episode);});
      disc.addEventListener('click',()=>{if(audio.paused)audio.play().catch(()=>audio.focus());else audio.pause();});
      copy.append(audio);
    }else disc.disabled=true;
    row.append(disc,copy);rack.append(row);
  }
  host.append(rack);
}
function trainer(host){
 const panel=ns('section','puzzle'), parts=[];
 for(let row=0;row<3;row++){
  const block=ns('div','piece');let i=[1,3,4][row];
  const pic=image(data.game[6*row+i],['Голова','Корпус','Ноги'][row]);
  function next(n){i=(i+n+6)%6;pic.src=data.game[6*row+i]}
  const prev=button('‹','arrow',()=>next(-1)),more=button('›','arrow',()=>next(1));
  prev.setAttribute('aria-label',pic.alt+' — предыдущая часть');more.setAttribute('aria-label',pic.alt+' — следующая часть');
  block.append(prev,pic,more);panel.append(block);parts.push(next);
 }
 panel.append(button('Перемешать','primary',()=>parts.forEach(change=>change(1+Math.floor(Math.random()*5)))));
 host.append(panel,ns('h2','gallery-title','Кого собрали в чате'));
}
function bingo(host){
 const sheet=ns('div','sheet'),cells=ns('div','cells'),counter=ns('strong'),bar=ns('div','score');
 const labels='Монстера,Фламинго,Кекс,Тарелка с мишкой,Чёрный кот,Кофе со льдом,Хлеб,Манго,Майка,Скребок,Ролики,Лампа,Булочка,Книги,Арбуз,Платье,Корги,Мясорубка,Права,Пёс в ботинках,Чай,Котлета,Нюша,Рыжий кот,Банка'.split(',');
 const key='winter_bingo3';let state='0'.repeat(25);
 try{const saved=localStorage.getItem(key);if(/^[01]{25}$/.test(saved))state=saved}catch{}
 const flags=Array.from(state,Number);
 function paint(){
  Array.from(cells.children).forEach((el,i)=>{el.setAttribute('aria-pressed',String(!!flags[i]));el.textContent=flags[i]?'✓':''});
  const n=flags.reduce((a,b)=>a+b,0);counter.textContent=n===25?'Бинго! Все 25 на месте!':'Узнали '+n+' из 25';
  try{localStorage.setItem(key,flags.join(''))}catch{}
 }
 for(let i=0;i<25;i++){
  const btn=button('','',()=>{flags[i]=1-flags[i];paint()});btn.setAttribute('aria-label',labels[i]);cells.append(btn)
 }
 counter.setAttribute('aria-live','polite');
 bar.append(counter,button('Начать заново','ghost',()=>{flags.fill(0);paint()}));
 sheet.append(image(data.bingo,'Бинго зимней сезонки от Тани Любимцевой'),cells);host.append(bar,sheet);paint()
}
function veranda(host,items){
 for(const start of [0,5]){
  const lead=items[start],wrap=ns('section','evening'),note=ns('article','topic');
  const copy=ns('div');copy.append(ns('h2','gallery-title',lead.title),ns('p','',lead.text));
  note.append(player(lead.media[0],lead.title),copy);
  const responses=items.slice(start+1,start+5),strip=ns('div','cards');
  const open=i=>showItem(responses[i],'talks',{index:i,total:responses.length,open});
  responses.forEach((v,i)=>strip.append(card(v,'talks',()=>open(i))));
  wrap.append(note,strip);host.append(wrap)
 }
}
function quote(item){
 const block=ns('blockquote','chat-line');
 block.append(ns('p','',item.text),ns('cite','',item.author));
 return block;
}
function magazine(host,items){
 const [issue,...comments]=items;
 const story=ns('details','making'), bar=ns('div','reading-bar'),box=ns('div','reading-pane');
 story.append(ns('summary','','С чего всё началось'));
 for(const item of comments.slice(0,6))story.append(quote(item));
 const more=ns('details','making');more.append(ns('summary','','А когда вышел следующий эфир…'));
 for(const item of comments.slice(6))more.append(quote(item));
 const sheet=image(issue.media[0].src,'Ненаучный журнал № 09. Эффект Кати, или Кто ещё не сдал? Под редакцией Елены Фрай.');
 sheet.width=1080;sheet.height=6601;
 box.tabIndex=0;box.setAttribute('aria-label','Страница журнала, при увеличении её можно прокручивать по горизонтали');box.append(sheet);
 let zoom=1;
 function scale(next){
  const pos=box.getBoundingClientRect().top;
  const ratio=(box.scrollLeft+box.clientWidth/2)/sheet.clientWidth;
  zoom=next;
  sheet.style.width=(100*next)+'%';
  box.scrollLeft=ratio*sheet.clientWidth-box.clientWidth/2;
  if(pos<bar.getBoundingClientRect().bottom){
    const ref=bar.getBoundingClientRect().bottom;
    const y=Number(box.dataset.old||1);
    window.scrollBy(0,(ref-pos)*(next/y-1));
  }
  box.dataset.old=next;
  reset.textContent=Math.round(100*next)+'%';
  minus.disabled=next<=1;plus.disabled=next>=3;
 }
 const plus=button('+','zoom-paper',()=>scale(zoom+.5)),minus=button('−','zoom-paper',()=>scale(zoom-.5)),reset=button('100%','fit-paper',()=>scale(1));
 minus.disabled=true;
 plus.setAttribute('aria-label','Увеличить журнал');minus.setAttribute('aria-label','Уменьшить журнал');reset.setAttribute('aria-label','По ширине экрана');
 const edit=external('На сайте журнала ↗',data.extra.paper,'read-other');
 bar.append(minus,reset,plus,edit);
 const paper=ns('div','paper');
 paper.append(story,bar,box,more,back('fireside','В каминную'));host.append(paper);
}
function battle(host,items){
 const [meme,...talk]=items;
 const deck=ns('article','ballot');host.append(deck);
 const stages=['Что важнее на новогоднем столе?','Кому уступим место на столе?','Главный салат вечера'];
 let point=0;
 function step(k){
  if(k===0)point=0;
  const {options,total}=data.extra.polls[k];
  const head=ns('h2','',stages[k]);head.tabIndex=-1;
  const rows=ns('div','ballot-list'),status=ns('p','ballot-status','Выбор останется здесь. В чат ничего не отправится.');
  status.setAttribute('aria-live','polite');
  const foot=ns('div','ballot-foot');
  deck.replaceChildren(ns('span','round-no','Раунд '+(k+1)+' из 3'),head,rows,status,foot);
  const win=Math.max(...options.map(o=>o[1]));
  const controls=options.map(([label,count])=>{
   const answer=button('','ballot-option',()=>{
    if(count===win)point++;
    controls.forEach((el,j)=>{
     el.disabled=true;el.style.setProperty('--score',String(options[j][1]*100/total)+'%');
     el.classList.toggle('winner',options[j][1]===win);
     el.append(ns('strong','votes',options[j][1]));
    });
    answer.classList.add('picked');answer.setAttribute('aria-pressed','true');
    status.textContent=(count===win?'У вас с чатом один вкус! ':'У чата другой фаворит. ')+total+' '+inflect(total,'человек участвовал','человека участвовали','человек участвовали')+'. Можно было выбрать несколько ответов.';
    if(k===0)foot.append(quote(talk[0]),quote(talk[1]));
    if(k<2)foot.append(button('Следующий раунд','primary',()=>step(k+1)));
    else{
     const verdict=ns('section','verdict');
     verdict.append(ns('h3','','Совпадений с чатом — '+point+' из 3'),image(meme.media[0].src,'Селёдка в леопардовой шубе с бантом, от Nataly Sh'),quote(talk[2]),quote(talk[3]));
     foot.append(verdict,button('Сыграть ещё','ghost',()=>step(0)));
    }
    foot.querySelector('button').focus({preventScroll:true});
   });
   answer.append(ns('span','',label));rows.append(answer);return answer
  });
  if(deck.isConnected&&deck.getBoundingClientRect().top<0)deck.scrollIntoView({block:'start'});
  head.focus({preventScroll:true});
 }
 step(0)
}
function movies(host,items){
 const [gossip,video,song1,song2,...remarks]=items;
 const rack=ns('div','cinema'), paper=ns('article','film-card'), special=ns('article','film-card special');
 paper.append(ns('h2','gallery-title',gossip.title),player(gossip.media[0],gossip.title),ns('p','',gossip.text),anchor('Смотреть «Наш декабрь»','#results','ghost'));
 special.append(ns('h2','gallery-title','Женя и Лена'),ns('p','',video.text));
 const media=ns('div','jukebox'), options=ns('div','switch-track');
 const tracks=[video,song1,song2];
 function select(n){
  silentMedia(media);
  const chosen=tracks[n];
  media.replaceChildren(player(chosen.media[0],chosen.title),ns('small','',chosen.author));
  [...options.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(j===n)))
 }
 tracks.forEach((p,j)=>options.append(button(j===0?'Клип':p.title,'quiet',()=>select(j))));
 select(0);special.append(options,media);
 const scene=ns('details','making');scene.append(ns('summary','','Как они дошли до мирового господства'));
 for(const item of remarks)scene.append(quote(item));
 special.append(scene);rack.append(paper,special);host.append(rack)
}
function danceFact(host){
 const [fact,truth,reply]=groups.fact;
 const box=ns('details','fact'),q=ns('div','fact-panel'),panel=ns('div');
 const art=image(fact.media[0].src,'Правда или нет? Саша тверкала на федеральном канале','',true);
 const blurb=ns('h2','gallery-title','Саша тверкала на федеральном канале?');
 function choose(yes){
  art.src=truth.media[0].src;art.alt=truth.text;
  panel.replaceChildren(ns('h2','gallery-title',yes?'Угадали!':'А вот и правда!'),ns('p','',truth.text),quote(reply));
 }
 panel.append(blurb,button('Правда','primary',()=>choose(true)),button('Не верю','ghost',()=>choose(false)));
 q.append(art,panel);box.append(ns('summary','','Правда или нет? Угадай факт про Сашу'),q);host.append(box)
}
function snowball(host){
 const chat=ns('div','snow-chat'),line=ns('div','snow-note'),answer=ns('div','return-ball');
 const first=quote({author:data.extra.snowauthor,text:data.extra.snowline});
 answer.setAttribute('aria-live','polite');
 let n=0;
 const fling=button('Кинуть снежок','primary',()=>{
  const item=groups.snow[n++%groups.snow.length];fling.textContent='Ещё снежок';
  answer.replaceChildren(quote(item));
  if(!matchMedia(qMusic).matches){
   const dot=ns('i','flying-snow');chat.append(dot);
   const dx=Math.min(170,chat.clientWidth*.29);
   dot.animate([{transform:'translate(-'+dx+'px,30px) scale(.5)'},{transform:'translate(0,-68px) scale(1.25)',offset:.52},{transform:'translate('+dx+'px,25px) scale(.24)'}],{duration:480}).onfinish=()=>dot.remove();
   answer.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:230,delay:430,fill:'backwards'})
  }
 });
 line.append(first,fling);chat.append(line,answer);host.append(chat)
}

function books(host, library){
 const titles=library.slice(0,-1), present=library.at(-1), all=library;
 const storage='ssp-winter-reading-list', choices=new Set();
 try{
  const kept=JSON.parse(localStorage.getItem(storage)||'[]');
  for(const id of kept)if(all.some(book=>book.id===id))choices.add(id)
 }catch{}
 const shelf=ns('section','wooden-case'), switcher=ns('div','bookmark-tools');
 const directory=ns('div','library'), note=ns('details','making note-from-dasha');
 const selection=ns('div','saved-books');selection.hidden=true;
 const status=ns('p','sr-only');status.setAttribute('aria-live','polite');
 const surprise=button('Книга на вечер','primary',()=>{
  let idx=Math.floor(Math.random()*titles.length);
  if(idx===last)idx=(idx+1)%titles.length;
  last=idx;open(idx)
 });
 let last=-1;
 const list=button('','quiet my-shelf',()=>{
  selection.hidden=!selection.hidden;
  list.setAttribute('aria-expanded',String(!selection.hidden));
 });
 list.setAttribute('aria-expanded','false');
 const marks=new Map();
 function refresh(){
  for(const [idx,el] of marks){
   const on=choices.has(all[idx].id);
   el.setAttribute('aria-pressed',String(on));
   el.setAttribute('aria-label',(on?'Снять закладку — ':'Хочу прочитать — ')+all[idx].title+' · '+all[idx].author);
   el.textContent=on?'✓':'＋'
  }
  list.textContent='Мой список · '+choices.size;
  selection.replaceChildren();
  if(!choices.size)selection.append(ns('p','','Нажми плюс на обложке, чтобы сохранить книгу в этом браузере.'));
  else{
   const ul=ns('ol');
   for(const [idx,item] of all.entries())if(choices.has(item.id)){
    const row=ns('li');row.append(button(item.title+(item===present?'':' · '+item.author),'book-text',()=>open(idx)));ul.append(row)
   }
   selection.append(ul)
  }
 }
 function toggle(idx){
  const item=all[idx];
  if(choices.has(item.id))choices.delete(item.id);else choices.add(item.id);
  try{localStorage.setItem(storage,JSON.stringify([...choices]))}catch{}
  refresh();status.textContent=item.title+(choices.has(item.id)?' в списке для чтения':' удалена из списка')
 }
 function open(index){
  showItem(all[index],'books',{index,total:all.length,open});
  const panel=dialog.querySelector('.viewer-content');panel.classList.add('reader');
  const save=button('','quiet save-title',()=>{toggle(index);update()});
  function update(){
   const on=choices.has(all[index].id);
   save.setAttribute('aria-pressed',String(on));
   save.textContent=on?'✓ В моём списке':'＋ Хочу прочитать';
  }
  update();panel.querySelector('.viewer-nav').before(save)
 }
 function volume(item,index){
  const box=ns('div','jacket'), zoom=button('','enlarge-book',()=>open(index));
  zoom.append(image(item.media[0].src,item.title+' · '+item.author,'',index>=5));
  const tag=button('','book-ribbon',()=>toggle(index));marks.set(index,tag);
  box.append(zoom,tag);return box
 }
 note.append(ns('summary','','От Даши и клуба медленных чтецов'),quote(data.extra.dasha));
 for(const item of groups.bookclub)note.append(quote(item));
 switcher.append(surprise,list);
 titles.forEach((item,index)=>shelf.append(volume(item,index)));
 const gift=ns('aside','santa-gift'), description=ns('div');
 description.append(ns('h2','gallery-title','Подарок от хлебного тайного Санты'),quote(present));
 gift.append(volume(present,all.length-1),description);
 directory.append(switcher,selection,status,shelf,note,gift,back('fireside','В каминную'));
 host.append(directory);refresh()
}
// The entries below follow the final gift announcement, including the seven extra prizes.
const giftBundles=[
  ['Фитнес-браслет WHOOP',[
    ['Лена','ElenaFry','Лена, у тебя 38 тренировок и комплексов, а мы больше всего радуемся твоему «О! Кайф! Тренировка!» И когда ты успевала ещё и выпускать «Ненаучный журнал»?', 'Итоги Лены','results',18038]
  ]],
  ['Пуховик «Кантри Лео» от Country',[
    ['Наташа','Sharafon_me','Твою тренировку в наряде для корпоратива мы запомним надолго! Особенно то, что из всего наряда тренироваться мешал только бант 😁','Посмотреть тест-драйв наряда','workouts',17806]
  ]],
  ['Участие в AI-конференции Gconf',[
    ['Женя','Jenyashh','После переписки ковра с терапевтом нам очень интересно, что ты навайбкодишь!','Почитать переписку ковра','results',15589]
  ]],
  ['Бокс от HAVE a METAL',[
    ['Марина','honeymarishka','За отчёты в стихах и рэп SoftPower Paradise.','Почитать рэп Марины','results',15470]
  ]],
  ['Худи #Sekta',[
    ['Яна','llyanall','За объятия на весь чат.'],
    ['Таня','tanyalyu','За бинго про 25 соседей.'],
    ['Света','Svetlana_zhuu','Света, твой девиз «Теплее к себе» мы поняли буквально 😁','Посмотреть заставку Светы','results',15692]
  ]],
  ['Лонги #Sekta',[
    ['Полина','linalie881','За умение договариваться с собой и находить свой ритм даже в декабре.'],
    ['Доча','nine_amp','За утренние таймлапсы из Красной Поляны.'],
    ['Аня','anyavostrik','За первые зимние пробежки.','Как Аня решилась побежать','results',18995]
  ]],
  ['Два сертификата Клиники Фомина по 10\u00a0000\u00a0₽',[
    ['Даша','shibaevadaria','За сердечко с коврика для всех, кто устал.','Прочитать Дашино письмо','gifts',13159],
    ['Маша','iammarytoo','За приглашения потренироваться вместе!']
  ]],
  ['Неделя на направлении VIP от #Sekta',[
    ['Лиза Розанова','arbuzovna','За итоги в формате стендапа!','Посмотреть стендап Лизы','results',18936]
  ]],
  ['Шесть сертификатов #Sekta по 4\u00a0000\u00a0₽',[
    ['Даша','Daa_sh_a','За все утроворки и все основные тренировки.'],
    ['Булочка с корицей','Aridori','За то, что в декабре получилось высыпаться.'],
    ['Таня','rizhikova_tatyana','За 45 минут на роликах в декабре.'],
    ['Вера','Vera_Voy','За танцы с динозавриком.','Посмотреть танец Веры','dances',14881],
    ['Оля','tiriaki','За шесть тысяч шагов по квартире за один вечер.'],
    ['Катя','rina_kruglova','За серенаду тунцу и тренировки в поездке 😁']
  ]]
];
function presents(params){
  const photoNote={"id": 13159, "author": "Дарья Шибаева", "text": "Друзья, сектанты, чат, все все все! Несу вам с коврика сердечко! Я шлю его всем, кто устал в конце года, кто болеет, у кого недомогать дети, муж, звери, всем у кого спад мотивации, плохое настроение, холод, кто не успел сделать тренировку, выпить кофе, позавтракать, всем кто не выспался, кому грустно, кто не чувствует праздничного джингл белса, у кого горящие дедлайны, злые начальники, вредные коллеги, если вдруг у вас просто темная полоса — знайте: вы не одни, и кто-то сейчас испытывает похожее чувство, сделайте вдох выдох, возьмите паузу , найдите время для небольшого релакса, скоро точно все пойдет на лад, вы со всем справитесь, потому что вы самые лучшие, а в секте других и не бывает! \n❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥\nХорошей всем пятницы!!", "media": [{"kind": "photo", "src": "second/media/p13159.jpg", "poster": "second/media/t13159.jpg"}]};
  const page=ns('section','album album-gifts');
  const bar=ns('div','album-bar');
  bar.append(params.get('via')==='quiz'?back('quiz','К игре'):back('fireside'),ns('span','room-name','Каминная'));
  const hero=ns('header','gift-hero');
  const picture=image('assets/gifts.jpg','Под ёлкой уже ждут браслет WHOOP, пуховик «Кантри Лео» и розовое худи.','gift-picture');
  const lead=ns('div','gift-lead');
  const title=head('Чат, дарим ');
  title.append(ns('em','','подарки!'));
  const note=ns('p','','В начале декабря под ёлкой лежало 12 подарков. Потом мы почитали ваши итоги. В общем, теперь их ');
  note.append(ns('strong','','19'),document.createTextNode(' 😁'));
  const announcement=ns('span','heart-status');announcement.setAttribute('role','status');
  const jewel=image('assets/chrome-heart.webp','','gift-jewel');
  let stop=()=>{};
  const celebrate=()=>{
    stop();
    announcement.textContent='Тысяча сердечек от кураторов летит к тебе!';
    stop=showerOfHearts(jewel,()=>{announcement.textContent='';});
  };
  const heartButton=label=>{
    const b=button(label,'primary gift-receive',celebrate);
    b.prepend(image('assets/chrome-heart.webp','','gift-icon'));return b;
  };
  const list=ns('section','gift-list');
  const heading=ns('h2','','Кому что дарим');heading.tabIndex=-1;
  list.append(heading);
  const links=ns('div','gift-jumps');
  const jump=button('Кому что дарим ↓','gift-skip',()=>{
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start',behavior:matchMedia(qMusic).matches?'instant':'smooth'});
  });
  links.append(heartButton('Получить сердечки от кураторов'),jump);
  lead.append(title,note,links);
  hero.append(bar,picture,lead);
  const letter=ns('article','gift-letter');
  const words=ns('div','gift-words');
  words.append(ns('h2','','Чат, вы вообще знаете, какие вы классные?'));
  const open=(group,id)=>showItem(group==='gifts'?photoNote:groups[group].find(item=>item.id===id),group);
  const anecdote=ns('p','','Аня увидела, как вы бегаете в такую холодрыгу, и впервые сама захотела побегать зимой. А Полина и Женя успели ');
  anecdote.append(button('встретиться на пересадке в Цюрихе','gift-inline',()=>open('results',17655)),document.createTextNode('. И обе принесли друг другу шоколадки!'));
  words.append(ns('p','','Мы сели читать ваши итоги и то и дело звали друг друга посмотреть, что вы написали. Знаете, что нас особенно тронуло? Сколько в ваших итогах было друг друга.'),
    ns('p','','Вот, например, Даша пишет, что «когда в шесть утра кто-то уже отчитался за УВ, одеяло и подушка отступают сами собой». Представляете? Кто-то просто поставил свой #кирпич и заодно вытащил из-под одеяла ещё одного человека 😁'),anecdote,
    ns('p','','Вы звали друг друга потренироваться, болели за Егора все сто километров, передавали приветы в эфире Радио Таси. И умудрялись рассмешить нас до слёз то перепиской ковра с терапевтом, то серенадой тунцу.'),
    ns('p','','А тем, кто тихонько читал чат, отдельные обнимашки! Может, про твою прогулку, горячий завтрак или тот самый вечер, когда наконец получилось лечь пораньше, знаешь только ты. И это тоже твои кирпичики. Из них и складывается опора для себя.'),
    ns('p','','А помните, как Даша прислала с коврика сердечко всем, кто устал? Даша, мы подхватим! От нас каждому в этом доме ещё тысяча 💜'),
    ns('strong','gift-sign','Обнимаем, ваши кураторы #Sekta'));
  const photo=button('','gift-polaroid',()=>open('gifts',13159));
  photo.setAttribute('aria-label','Открыть письмо Даши с коврика');
  photo.append(image(photoNote.media[0].src,'Даша складывает пальцы сердечком на фоне ёлки.'),ns('span','','«Несу вам с коврика сердечко!»'),ns('small','','Даша Шибаева  ↗'),jewel);
  letter.append(words,photo);
  const stack=ns('div','gift-stack');
  for(const [index,[prize,names]] of giftBundles.entries()){
    const card=ns('article','gift-bundle');
    if(!index)card.append(ns('span','gift-main','Главный подарок от #Sekta'));
    const prizeTitle=ns('h3','',prize);
    const people=ns('ul','gift-people');
    for(const [name,nick,reason,action,group,id] of names){
      const person=ns('li','gift-person');
      person.append(ns('strong','',name),ns('span','gift-handle','@'+nick),ns('p','',reason));
      if(action)person.append(button(action,'gift-memory',()=>open(group,id)));
      people.append(person);
    }
    card.append(prizeTitle,people);stack.append(card);
  }
  list.append(stack);
  const end=ns('footer','gift-end');
  end.append(ns('h2','','Спасибо за этот декабрь!'),ns('p','','Поздравляем и обнимаем весь наш дом 🩷'),heartButton('Ещё тысячу сердечек!'),back('fireside','В каминную'));
  page.append(hero,letter,list,end,announcement);
  root.append(page);
  cleanup=()=>stop();
}

// A single overlay draws all 1,000 hearts. Each colour is painted just once.
function showerOfHearts(jewel,onEnd){
  const reduced=matchMedia(qMusic).matches, overlay=ns('div','heart-rain');
  const canvas=ns('canvas');canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx){onEnd();return ()=>{};}
  const palette=[['#ffb0dd','#ff4389','#c31965'],['#eddbff','#ac7fff','#7746ce'],['#fffccd','#ecff87','#a0bd37'],['#ffe2ef','#ff98d3','#e34d96'],['#ffaba6','#ff375a','#cb1549']];
  const sprites=palette.map(colors=>{
    const stamp=ns('canvas');stamp.width=stamp.height=96;
    const c=stamp.getContext('2d'),g=c.createLinearGradient(9,7,82,86);
    colors.forEach((v,i)=>g.addColorStop(i/2,v));
    c.beginPath();c.moveTo(48,88);c.bezierCurveTo(32,74,3,54,3,31);
    c.bezierCurveTo(3,5,32,-1,48,20);c.bezierCurveTo(64,-1,93,5,93,31);
    c.bezierCurveTo(93,54,64,74,48,88);c.closePath();
    c.fillStyle=g;c.fill();c.strokeStyle='#ffffffb0';c.lineWidth=2;c.stroke();
    c.beginPath();c.moveTo(14,32);c.quadraticCurveTo(14,18,28,17);c.lineCap='round';c.lineWidth=5;c.stroke();return stamp;
  });
  if(jewel.naturalWidth){
    const stamp=ns('canvas');stamp.width=stamp.height=96;
    stamp.getContext('2d').drawImage(jewel,0,0,96,96);sprites.push(stamp);
  }
  let w,h,scale,unit,frame,timer,closed=false;
  const particles=Array.from({length:1000},(_,i)=>({
    x:(i%40+Math.random())/40, y:(Math.floor(i/40)+Math.random())/25,
    start:i<55?-Math.random()*490:Math.random()*4580,
    duration:2450+Math.random()*1460, size:.45+1.1*Math.random()**2,
    phase:Math.random()*Math.PI*2, drift:(Math.random()-.5)*95,
    spin:(Math.random()-.5)*3, sprite:sprites[i%sprites.length]
  }));
  function size(){
    w=overlay.clientWidth;h=overlay.clientHeight;
    scale=Math.min(1.75,devicePixelRatio||1);unit=Math.max(16,Math.min(42,Math.sqrt(w*h)/31));
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    if(reduced)draw(0);
  }
  function draw(ms){
    ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const heart of particles){
      const t=reduced ? 0.5 : (ms-heart.start)/heart.duration;
      if(t<0||t>=1)continue;
      const wave=heart.phase+t*7;
      const x=w*heart.x+(reduced?0:Math.sin(wave)*unit+heart.drift*t);
      const y=reduced?h*heart.y:-2*unit+(h+4*unit)*(.5*t+.5*t*t);
      const a=heart.spin*(t-.5)+Math.cos(wave)*.36;
      const px=heart.size*unit*scale*(reduced ? 0.65 : 1),sx=px*(.86+.14*Math.cos(wave*2));
      const c=Math.cos(a),s=Math.sin(a);
      ctx.setTransform(c*sx,s*sx,-s*px,c*px,x*scale,y*scale);
      ctx.globalAlpha=reduced ? 0.64 : 0.92;
      ctx.drawImage(heart.sprite,-.5,-.5,1,1);
    }
  }
  function dismiss(e){if(e.key==='Escape')end();}
  function end(){
    if(closed)return;
    closed=true;cancelAnimationFrame(frame);clearTimeout(timer);
    removeEventListener('resize',size);removeEventListener('keydown',dismiss);
    overlay.remove();onEnd();
  }
  const close=button('×','rain-close',end);
  close.setAttribute('aria-label','Убрать сердечки');
  overlay.append(canvas,close);document.body.append(overlay);
  size();addEventListener('resize',size);addEventListener('keydown',dismiss);
  if(reduced)timer=setTimeout(end,2800);
  else{
    const start=performance.now();
    const tick=now=>{
      if(closed)return;
      const ms=now-start;
      if(ms>8500){end();return;}
      draw(ms);frame=requestAnimationFrame(tick);
    };
    tick(start);
  }
  return end;
}

// The same PNG goes to the preview, the download and the native share sheet.
const januaryCards=(()=>{
  const W=1080,H=1920,ink='#182555',lime='#e8fd94';
  const looks=[
    ['Письмо','january-mail.png','letter'],
    ['Дом','tall.png','house'],
    ['Снег','january-snow.png','snow'],
    ['Тюлень','january-seal.png','seal'],
    ['Букет','january-cozy.png','bouquet']
  ];
  const store=new Map();
  const bundles=new Map();
  async function picture(src){
    if(location.protocol==='file:'){
      const pack=src==='january-seal.png'?'seal':/january-(friend|cozy)/.test(src)?'bouquet':'';
      if(!bundles.has(pack))bundles.set(pack,new Promise((resolve,reject)=>{
        const local=ns('script');local.src='assets/january-local'+(pack?'-'+pack:'')+'.js';
        local.onload=()=>resolve(window['january'+(pack||'Pictures')]);
        local.onerror=()=>{local.remove();bundles.delete(pack);reject(new Error('Local artwork unavailable'));};
        document.head.append(local);
      }));
      return (await bundles.get(pack))[src];
    }
    return 'assets/'+src;
  }
  function load(src){
    if(!store.has(src))store.set(src,picture(src).then(uri=>new Promise((resolve,reject)=>{
      const img=new Image();
      img.onload=()=>resolve(img);
      img.onerror=()=>reject(new Error('Missing artwork: '+src));
      img.src=uri;
    })).catch(e=>{store.delete(src);throw e;}));
    return store.get(src);
  }
  const heading=size=>'italic 700 '+size+'px Winter, "Arial Narrow", sans-serif';
  function paint(c,img,x,y,w,a=0,opacity=1){
    const h=w*img.naturalHeight/img.naturalWidth;
    c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=opacity;
    c.drawImage(img,-w/2,-h/2,w,h);c.restore();
  }
  function stars(c,seed,count,ceiling){
    let state=seed;
    function next(){state=(state*16807)%2147483647;return state/2147483647;}
    c.save();
    for(let i=0;i<count;i++){
      const x=next()*W,y=next()*ceiling,r=.6+next()**3*3.1;
      c.globalAlpha=.22+next()*.66;c.fillStyle='#fff';
      c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
    }
    c.restore();
  }
  function shine(c,x,y,r){
    c.save();c.translate(x,y);c.fillStyle='white';c.shadowColor='#fff';c.shadowBlur=14;
    c.beginPath();c.moveTo(0,-r);
    for(let i=0;i<4;i++){c.quadraticCurveTo(0,0,r*.78,0);c.rotate(Math.PI/2);}
    c.fill();c.restore();
  }
  // Wrap only at word boundaries. Prefer balanced lines, keep prepositions with the next word.
  function linesFor(c,text,width,height,maxSize){
    const words=text.split(/\s+/),n=words.length;
    for(let size=maxSize;size>=40;size-=2){
      c.font=heading(size);
      const measured=words.map(w=>c.measureText(w).width);
      const space=c.measureText(' ').width;
      const limit=Math.floor(height/(size*1.135));
      if(!limit||measured.some(w=>w>width)||measured.reduce((a,b)=>a+b,0)>limit*width)continue;
      const scores=new Array(n+1).fill(Infinity),breaks=[];
      scores[n]=0;
      for(let i=n-1;i>=0;i--){
        let w=0;
        for(let j=i;j<n;j++){
          w+=measured[j]+(j===i?0:space);
          if(w>width)break;
          const dangling=j<n-1 && /^(а|в|с|со|во|к|за|на|для|по|не|о|и|у|из|от|но|то|я|до|про|что|как|это|или|мы|его|же|мне|бы|ты|все)$/iu.test(words[j]);
          const score=scores[j+1]+.28+(1-w/width)**2+(dangling ? .29 : 0)+(j===n-1&&w<width*.32 ? .75 : 0);
          if(score<scores[i]){scores[i]=score;breaks[i]=j+1;}
        }
      }
      const lines=[];
      for(let pos=0;pos<n&&breaks[pos];pos=breaks[pos])lines.push(words.slice(pos,breaks[pos]).join(' '));
      if(!lines.length||lines.length>limit||lines.join(' ')!==text)continue;
      const metrics=lines.map(t=>c.measureText(t));
      const advance=1.135*size;
      const top=Math.max(size*.8,metrics[0].actualBoundingBoxAscent||0);
      const bottom=Math.max(size*.18,metrics[metrics.length-1].actualBoundingBoxDescent||0);
      const h=top+(lines.length-1)*advance+bottom;
      if(h<=height&&metrics.every(m=>Math.max(m.width,m.actualBoundingBoxLeft+m.actualBoundingBoxRight||0)<width+24))return {lines,size,h,top,advance};
    }
    throw new Error('Unfittable quote');
  }
  function typeset(c,text,box){
    const {x,y,width,height,maxSize,align,color}=box;
    c.save();c.textBaseline='alphabetic';c.textAlign=align;
    const layout=linesFor(c,text,width,height,maxSize);
    const start=y+(height-layout.h)/2+layout.top;
    c.fillStyle=color;
    if(color==='#fff'){c.shadowBlur=14;c.shadowColor='rgba(20,21,74,.38)';c.shadowOffsetY=3;}
    layout.lines.forEach((s,i)=>c.fillText(s,x,start+layout.advance*i));
    c.restore();
    return layout;
  }
  function logo(c,img,x,y,w,dark=false){
    if(!dark){paint(c,img,x,y,w);return;}
    const b=ns('canvas');b.width=Math.round(w*2);b.height=Math.round(b.width*img.naturalHeight/img.naturalWidth);
    const ctx=b.getContext('2d');ctx.drawImage(img,0,0,b.width,b.height);
    ctx.globalCompositeOperation='source-in';ctx.fillStyle=ink;ctx.fillRect(0,0,b.width,b.height);
    c.drawImage(b,x-w/2,y-b.height/4,w,b.height/2);
  }
  function stamp(c,heart,dark){
    c.save();
    c.translate(884,154);c.rotate(.15);c.fillStyle='#fff';
    const edge=new Path2D();edge.rect(-85,-94,170,188);
    for(let i=-4;i<=4;i++)for(const j of [-85,85]){
      edge.moveTo(j+5.6,i*21);edge.arc(j,i*21,5.6,0,2*Math.PI);
    }
    for(let i=-3;i<=3;i++)for(const j of [-94,94]){
      edge.moveTo(i*22+5.6,j);edge.arc(i*22,j,5.6,0,2*Math.PI);
    }
    c.save();c.shadowColor='#25185744';c.shadowBlur=10;c.shadowOffsetY=4;
    c.fillRect(-75,-85,150,170);c.restore();
    c.save();c.beginPath();c.rect(-85,-94,170,188);c.clip();c.fill(edge,'evenodd');c.restore();
    const g=c.createLinearGradient(-60,-85,59,85);
    g.addColorStop(0,dark?'#b3a5fd':'#efd4fb');g.addColorStop(1,dark?'#e4d7ff':'#9896fe');
    c.fillStyle=g;c.fillRect(-70,-79,140,158);
    paint(c,heart,-1,0,123,-.13);shine(c,39,-40,15);c.restore();
    c.save();c.translate(781,175);c.rotate(-.16);
    c.strokeStyle=dark?'#353272b8':'#ffffffc0';c.lineWidth=3.3;
    for(let i=-1;i<=1;i++){
      const y=18*i;c.beginPath();c.moveTo(-145,y);
      for(let j=-145;j<22;j+=84)c.bezierCurveTo(j+25,y-23,j+54,y+23,j+84,y);
      c.stroke();
    }
    c.restore();
  }
  function address(c,light){
    c.save();c.translate(84,108);
    c.fillStyle=light?'white':ink;c.font='32px Inter, sans-serif';c.textBaseline='middle';
    c.fillText('Из декабря',0,0);
    c.lineWidth=3;c.strokeStyle=c.fillStyle;
    const sw=c.measureText('Из декабря').width+24;
    c.beginPath();c.moveTo(sw,2);c.lineTo(sw+88,2);c.moveTo(sw+75,-10);c.lineTo(sw+88,2);c.lineTo(sw+75,14);c.stroke();
    c.translate(0,66);c.rotate(-.037);c.fillStyle=lime;c.fillRect(-9,-32,333,68);c.fillStyle=ink;
    c.font=heading(48);c.fillText('СЕБЕ В ЯНВАРЬ',7,4);c.restore();
  }
  function tape(c,brand){
    c.save();c.translate(W/2,814);c.rotate(-.071);
    c.shadowColor='#39295540';c.shadowBlur=7;c.shadowOffsetY=6;
    c.fillStyle=lime;c.fillRect(-620,-40,1240,80);c.shadowColor='transparent';
    for(let i=-2;i<=2;i++){
      logo(c,brand,i*291,0,226,true);
      c.save();c.beginPath();c.translate(i*291+145,0);c.fillStyle=ink;
      for(let z=0;z<16;z++){const a=Math.PI*z/8,r=z%2?7:22;c.lineTo(r*Math.cos(a),r*Math.sin(a));}
      c.closePath();c.fill();c.restore();
    }
    c.restore();
  }
  async function render(quote,index){
    const [bg,brand,sekta,heart,gem,star,limeStar,friend]=await Promise.all([
      load(looks[index][1]),load('january-ssp.svg'),load('january-sekta.svg'),load('chrome-heart.webp'),
      load('gem-sparkle.webp'),load('rhinestone-star.webp'),load('lime-grain-star.webp'),
      index===4?load('january-friend.png'):null,
      document.fonts.load(heading(78),'Идём домой'),document.fonts.load('32px Inter','Из декабря')
    ]);
    const canvas=ns('canvas');canvas.width=W;canvas.height=H;
    const c=canvas.getContext('2d',{alpha:false});
    c.imageSmoothingQuality='high';
    let layout;
    if(index===0){
      const paper=c.createLinearGradient(0,800,W,0);
      paper.addColorStop(0,'#e1e9ff');paper.addColorStop(.52,'#faf9ff');paper.addColorStop(1,'#e3dbff');
      c.fillStyle=paper;c.fillRect(0,0,W,H);
      paint(c,limeStar,1060,670,418,.2,.6);stars(c,16,305,810);
      c.drawImage(bg,0,720,W,W*bg.naturalHeight/bg.naturalWidth);
      c.fillStyle=paper;c.beginPath();c.moveTo(0,710);c.lineTo(W,710);c.lineTo(W,772);c.lineTo(0,851);c.closePath();c.fill();
      tape(c,brand);address(c,false);stamp(c,heart,true);
      layout=typeset(c,quote,{x:82,y:265,width:904,height:462,maxSize:110,align:'left',color:ink});
      logo(c,sekta,174,1814,185);
    }else if(index===1){
      c.fillStyle='#262353';c.fillRect(0,0,W,H);
      c.drawImage(bg,-30,129,1140,1140*bg.naturalHeight/bg.naturalWidth);
      const sky=c.createLinearGradient(0,0,0,1030);
      sky.addColorStop(0,'#171c4a');sky.addColorStop(.13,'#232958');sky.addColorStop(.55,'#25235a8c');sky.addColorStop(.91,'#37206540');sky.addColorStop(1,'#40236300');
      c.fillStyle=sky;c.fillRect(0,0,W,1030);
      stars(c,303,185,970);address(c,true);stamp(c,heart,false);
      layout=typeset(c,quote,{x:540,y:318,width:873,height:550,maxSize:110,align:'center',color:'#fff'});
      shine(c,82,887,31);shine(c,607,932,17);shine(c,991,282,19);
      logo(c,brand,540,1790,340,true);
    }else if(index===2){
      c.drawImage(bg,-224,0,1537,H);
      address(c,true);stamp(c,heart,false);
      paint(c,limeStar,77,319,316,-.1,.8);paint(c,star,931,1118,204,.18);
      paint(c,gem,180,1232,161,-.24);paint(c,heart,543,1452,491,.15);
      shine(c,750,1290,51);shine(c,336,1415,23);shine(c,882,1320,22);shine(c,1007,476,25);
      layout=typeset(c,quote,{x:540,y:388,width:879,height:619,maxSize:112,align:'center',color:'#fff'});
      const snow=c.createLinearGradient(0,1640,0,H);
      snow.addColorStop(0,'#e1e9ff00');snow.addColorStop(.59,'#e8efffa8');snow.addColorStop(1,'#e4e6ff73');
      c.fillStyle=snow;c.fillRect(0,1640,W,280);
      logo(c,brand,538,1800,361,true);
    }else if(index===3){
      const pink=c.createLinearGradient(36,0,773,H);
      pink.addColorStop(0,'#ffcee7');pink.addColorStop(.31,'#ffedf4');
      pink.addColorStop(.64,'#ffd3e7');pink.addColorStop(1,'#c7b5ff');
      c.fillStyle=pink;c.fillRect(0,0,W,H);
      stars(c,24,680,H);
      paint(c,limeStar,1070,747,476,-.1,.68);
      paint(c,limeStar,23,1634,514,.26,.74);
      address(c,false);stamp(c,heart,true);
      layout=typeset(c,quote,{x:540,y:302,width:897,height:526,maxSize:122,align:'center',color:ink});
      // Frame the top of the original holiday greeting, stopping above its lettering.
      c.save();c.translate(540,1254);c.rotate(-.061);
      c.save();c.shadowColor='#49277752';c.shadowBlur=36;c.shadowOffsetY=21;
      c.fillStyle='#fffcfb';c.fillRect(-493,-342,986,720);c.restore();
      c.save();c.beginPath();c.moveTo(-470,-319);c.lineTo(470,-319);c.lineTo(470,221);
      c.lineTo(5,221);c.lineTo(-16,243);c.lineTo(-40,221);c.lineTo(-470,221);c.closePath();
      c.clip();c.drawImage(bg,-470,-319,940,940);c.restore();
      logo(c,brand,0,299,342,true);
      c.save();c.translate(-328,-336);c.rotate(-.183);
      c.fillStyle='#e2fb76e0';c.fillRect(-134,-36,268,72);
      c.strokeStyle='#ffffffca';c.lineWidth=2;c.setLineDash([6,11]);
      c.strokeRect(-128,-29,256,58);c.restore();c.restore();
      paint(c,star,942,879,190,.16);paint(c,heart,156,1600,209,-.23);
      paint(c,gem,929,1713,165,.23);shine(c,223,1554,32);shine(c,978,853,29);
      logo(c,sekta,540,1798,207,true);
    }else{
      const bgWidth=H*bg.naturalWidth/bg.naturalHeight;
      c.drawImage(bg,-bgWidth*.436,0,bgWidth,H);
      const dusk=c.createLinearGradient(0,0,0,1230);
      dusk.addColorStop(0,'#172a6240');dusk.addColorStop(.62,'#10205753');dusk.addColorStop(1,'#14205800');
      c.fillStyle=dusk;c.fillRect(0,0,W,1230);
      stars(c,51,370,1580);address(c,true);stamp(c,heart,false);
      layout=typeset(c,quote,{x:540,y:331,width:876,height:535,maxSize:118,align:'center',color:'#fff'});
      const shadow=c.createRadialGradient(0,0,0,0,0,349);
      shadow.addColorStop(0,'#240c598a');shadow.addColorStop(.56,'#31185c61');shadow.addColorStop(1,'#32226300');
      c.save();c.translate(544,1680);c.scale(1,.17);c.fillStyle=shadow;c.fillRect(-350,-350,700,700);c.restore();
      paint(c,friend,537,1308,788);
      shine(c,220,1050,43);shine(c,875,1289,32);shine(c,146,1017,16);
      paint(c,gem,908,993,172,.31);paint(c,star,118,1491,124,-.19);
      stars(c,219,100,1780);
      c.save();c.shadowColor='#162555a6';c.shadowBlur=13;c.shadowOffsetY=4;
      logo(c,brand,540,1805,355);c.restore();
    }
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    canvas.width=canvas.height=1;
    if(!blob)throw new Error('PNG not supported');
    return {blob,layout};
  }
  function open(saved,selected){
    if(!saved.length)return;
    const modal=ns('dialog','jan-modal');
    modal.setAttribute('aria-labelledby','jan-heading');
    const card=ns('div','jan-sheet'), heading=ns('h2','jan-title','Открытка себе в январь');
    heading.id='jan-heading';
    const close=button('×','jan-close',()=>modal.close());
    close.setAttribute('aria-label','Закрыть открытку');
    const select=ns('select','jan-choose');
    select.setAttribute('aria-label','Выбери фразу из сохранённых');
    saved.forEach((q,i)=>select.append(new Option((i+1)+'. '+q.quote,String(i))));
    let pos=Math.max(0,saved.findIndex(q=>q.id===selected)),theme=0,stampId=0,url='',file=null,running=false;
    const quoteBar=ns('div','jan-index');
    const label=ns('span','jan-counter');
    const prev=button('←','jan-arrow',()=>go(pos-1));
    const next=button('→','jan-arrow',()=>go(pos+1));
    prev.setAttribute('aria-label','Предыдущая сохранённая фраза');
    next.setAttribute('aria-label','Следующая сохранённая фраза');
    const picker=ns('div','jan-picker');picker.append(label,select);
    quoteBar.append(prev,picker,next);
    if(saved.length===1)quoteBar.hidden=true;
    const stage=ns('div','jan-preview');
    const pic=ns('img','jan-pic');
    pic.width=W;pic.height=H;
    const status=ns('p','jan-status','Готовим открытку…');
    status.setAttribute('role','status');
    const retry=button('Попробовать ещё раз','jan-retry',refresh);
    retry.hidden=true;
    const notice=ns('div','jan-loading');notice.append(status,retry);
    stage.append(pic,notice);
    const designs=ns('div','jan-styles');
    designs.setAttribute('role','group');designs.setAttribute('aria-label','Оформление открытки');
    looks.forEach(([name],i)=>designs.append(button(name,'jan-look',()=>{if(theme!==i){theme=i;refresh();}})));
    const actions=ns('div','jan-actions');
    const download=anchor('Скачать открытку','','primary jan-download');
    const share=button('Поделиться','jan-share',async()=>{
      if(!file||!modal.open)return;
      try{await navigator.share({files:[file]});}
      catch(e){if(e.name!=='AbortError')tip.textContent='Нажми и удерживай открытку, чтобы сохранить её.';}
    });
    share.hidden=true;
    const note=ns('p','jan-note','На открытке останется только фраза, без имени и ника. Сохрани её на телефон или отправь себе в «Избранное».');
    const tip=ns('p','jan-tip');
    tip.textContent=matchMedia('(pointer:coarse)').matches?'Или нажми и удерживай открытку.':'PNG · 1080 × 1920';
    actions.append(download,share);
    card.append(close,heading,note,quoteBar,stage,designs,actions,tip);
    modal.append(card);document.body.append(modal);
    modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
    modal.addEventListener('close',()=>{
      stampId++;
      if(url){const last=url;setTimeout(()=>URL.revokeObjectURL(last),20000);}
      pic.removeAttribute('src');file=null;modal.remove();
    },{once:true});
    function go(n){
      pos=(n+saved.length)%saved.length;refresh();
    }
    select.addEventListener('change',()=>go(Number(select.value)));
    modal.addEventListener('keydown',e=>{
      if(e.target===select||saved.length<2||e.altKey||e.ctrlKey||e.metaKey)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(pos+(e.key==='ArrowLeft'?-1:1));}
    });
    function refresh(){
      stampId++;
      select.value=String(pos);label.textContent='Фраза '+(pos+1)+' из '+saved.length;
      [...designs.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(theme===i)));
      file=null;download.removeAttribute('href');download.setAttribute('aria-disabled','true');share.disabled=true;
      retry.hidden=true;notice.hidden=false;status.textContent='Готовим открытку…';
      pic.hidden=true;pic.removeAttribute('src');
      if(!running)generate();
    }
    async function generate(){
      running=true;
      // Serialise fast switches so mobile Safari never needs several full canvases at once.
      while(modal.open){
        const current=stampId,phrase=saved[pos],style=theme;
        let fresh='';
        try{
          const {blob}=await render(phrase.quote,style);
          if(current!==stampId||!modal.open)continue;
          fresh=URL.createObjectURL(blob);
          const probe=new Image();probe.src=fresh;
          await probe.decode();
          if(current!==stampId||!modal.open){URL.revokeObjectURL(fresh);continue;}
          const old=url;url=fresh;
          pic.src=url;pic.alt='Открытка «'+looks[style][0]+'». '+phrase.quote;
          pic.hidden=false;notice.hidden=true;
          const number=phrase.number?'classic-'+phrase.number:houseVoices.entries.indexOf(phrase)+1;
          const filename='sekta-january-'+looks[style][2]+'-'+number+'.png';
          download.href=url;download.download=filename;download.removeAttribute('aria-disabled');
          share.hidden=true;
          if(navigator.share&&navigator.canShare&&window.File){
            try{
              file=new File([blob],filename,{type:'image/png'});
              share.hidden=!navigator.canShare({files:[file]});share.disabled=false;
            }catch{file=null;}
          }
          if(old)setTimeout(()=>URL.revokeObjectURL(old),1500);
        }catch(e){
          if(fresh&&fresh!==url)URL.revokeObjectURL(fresh);
          if(current!==stampId||!modal.open)continue;
          status.textContent='Не получилось собрать открытку. Попробуй ещё раз или выбери другой фон.';
          retry.hidden=false;console.warn('Postcard rendering failed',e);
        }
        if(current===stampId)break;
      }
      running=false;
    }
    modal.showModal();close.focus({preventScroll:true});refresh();
    return modal;
  }
  return {open,render};
})();

// Only the selected excerpts, display names and references into this edition reach the site.
const houseVoices={"speakers":[["Маша Зуева","@masha_zu_13"],["Борис","@Chalihx"],["Аня","@anyavostrik"],["Марина","@dobraya_uchilka"],["Света","@Svetlana_zhuu"],["Наташа","@Sharafon_me"],["Даша","@Daa_sh_a"],["Женя","@Jenyashh"],["Таня Рыжикова","@rizhikova_tatyana"],["Лена","@ElenaFry"],["Вера","@Vera_Voy"],["Тася","@Tasya_yushchenko"],["Булочка с корицей","@Aridori"],["Таня Любимцева","@tanyalyu"],["Маша 😎","@iammarytoo"],["Наташа 💪","@Lookhowcute"],["Катя","@rina_kruglova"],["Доча","@nine_amp"],["Оля","@ov_nikitina"],["Лиза","@arbuzovna"],["Полина","@linalie881"],["Яна","@llyanall"],["Ася","@AsiaV_nutrition"],["Оля Гавриш","@Olyagavrish"],["Даша Шибаева","@shibaevadaria"],["Марина 🌊","@honeymarishka"]],"chapters":[["В своём темпе","movement"],["Теплее к себе","green"],["С собой в январь","fireside"]],"entries":[{"id":18509,"speaker":7,"round":0,"quote":"Я делаю лучшее из возможного. Всегда.","story":"В списке того, что помогало Жене в декабре, этот пункт назывался «Доброта к себе». А начинался список с одного маленького шага."},{"id":15598,"speaker":1,"round":0,"quote":"не бей лежачего, он разминает шею)","story":"На утроворке попросили закрыть глаза. Борис обрадовался, что проснулся к концу занятия."},{"id":17957,"speaker":4,"round":0,"quote":"Я еще в пути к себе, но всё получится.","story":"Света не знала, как подвести итоги без замеров и фото «до». Села писать, и у неё набралось целых шесть карточек.","memory":["results",17923,"Полистать Светины итоги"]},{"id":19002,"speaker":0,"round":0,"quote":"Иногда чтобы сделать тренировку мне приходилось телефон на ёлку вешать)))","story":"Дети выключали тренировку, а Маша очень хотела пройти курс. Так у ёлки появилось ещё одно назначение.","memory":["results",19002,"Посмотреть фото Маши"]},{"id":17318,"speaker":21,"round":0,"quote":"Дай себе время 🤗","story":"Даша написала, что пока даже с кровати встать трудно. Яна напомнила, что уставать нормально, и прислала объятия."},{"id":15710,"speaker":9,"round":1,"quote":"Если какао с корицей в чашке значит четверг🤣❤️","story":"Таня пила какао с мандарином и спросила, уж не четверг ли сегодня. Была среда. После ответа Лены Таня написала «Поздравляю нас с днём четверга!»","memory":["coffee",15694,"Заглянуть в Танину чашку"]},{"id":14865,"speaker":24,"round":1,"quote":"Такое бывает, только когда человек изнутри светится, у тебя этот свет очень заметен","story":"Обсуждали Наташины причёски. На Дашины слова Наташа ответила «Это очень-очень значимые для меня слова 🫂»."},{"id":18526,"speaker":15,"round":1,"quote":"Захваленных учеников просим себя ещё раз похвалить за то, какие они крутые и офигенные 😏","story":"Женя напомнила, что в родительском чате такие просьбы оформляют иначе. Наталия тут же прислала целую строчку восклицательных знаков."},{"id":15690,"speaker":22,"round":1,"quote":"На самом деле, хорошо что делаешь и берёшь то, что тебе сейчас нужно ❤️","story":"Таня написала «делаю что могу могу мало)». Ася обратила внимание на самое первое слово."},{"id":18264,"speaker":5,"round":1,"quote":"Мы ж помним, что после самых тёмных времён всегда наступает рассвет♥️","story":"Марина написала Наташе «Обнимаю сто тыщ миллионов раз!» А Наташа пожелала им обеим ещё много раз встретиться здесь, лёгкими и счастливыми."},{"id":18050,"speaker":3,"round":2,"quote":"Дед Мороз, мы вели себя как могли)))","story":"Женя объявила, что в среду приходит Дед Мороз. Даша уточнила, только ли к тем, кто хорошо себя вёл. Марина ответила за всех."},{"id":14796,"speaker":11,"round":2,"quote":"Я вообще давно говорила тебе, что ты супер 😉","story":"Тася написала это Наташе. И вот что прилетело в ответ — «Супер-пауэр, мы тут все ♥️💪🏻»","memory":["pets",14794,"Посмотреть, с чего всё началось"]},{"id":18129,"speaker":14,"round":2,"quote":"Мне кажется для зимы мы все тут огромные молодцы!","story":"Яна благодарила себя за то, что смогла тренироваться каждый день. А Маша напомнила, сколько сил уходит на то, чтобы просто продолжать зимой."},{"id":18846,"speaker":6,"round":2,"quote":"Спасибо вам, что был такой декабрь — вместе!","story":"Даша рассказала, как ваши отчёты в шесть утра помогали ей выбраться из-под одеяла. А в ответ получила пожелание на новый год — сто мешков ресурса!","memory":["results",18846,"Почитать Дашины итоги"]},{"id":14829,"speaker":8,"round":2,"quote":"будет еще много-много хорошего и прекрасного","story":"Наташа рассказала, как любит последние дни декабря, когда хочется зажигать свечи и верить в лучшее. А Таня нашла слова для этого чувства."}],"former":[{"id":"old-14874","quote":"с танцеворком все плохо, но мне очень помогает представлять себя водорослей 🌱","story":"Аня тут же прислала видео. Теперь очень хочется попробовать её способ.","memory":["dances",14874,"Посмотреть танец Ани"],"speaker":2,"number":3},{"id":"old-19065","quote":"Фото прилагаю с ковром, потому что если без ковра, то как будто и не тренила 😅😄","story":"Марина догоняла тренировки. Среда уже готова, осталось ещё три дня. И да, ковёр в кадре!","memory":["workouts",19065,"Посмотреть отчёт с ковром"],"speaker":3,"number":4},{"id":"old-16685","quote":"Руки вышли из чата. Это сообщение дописывали мои ушасто-хвостатые😂","story":"Света сделала утроворк, доп и ещё три тренировки за понедельник. А потом добавила отдельный кирпич за то, что гордится собой.","speaker":4,"number":5},{"id":"old-16870","quote":"Не переживай, ты не одна такая. На экране «бум!», а мы просто «умца-умца-умца!» 🤣🤣","story":"Яна рассказала, как трудно повторять за тренерами, которые «гнутся как кошки». На Наташино «умца-умца» она ответила «Именно 😂».","speaker":5,"number":6},{"id":"old-18846","quote":"Когда в шесть утра кто-то уже отчитался за УВ, одеяло и подушка отступают сами собой.","story":"Даша рассказала, как по утрам её поднимали с кровати ваши отчёты. Вот так один утроворк помогал начаться другому.","memory":["results",18846,"Почитать Дашины итоги"],"speaker":6,"number":7},{"id":"old-15788","quote":"Можно мне пожалуйста #вау_кирпич в кредит?? Я завтра только домой поеду, и обязательно отдам!!!","story":"Нужно было приготовить блюдо по меню, а Женя только на следующий день собиралась домой. Оля ответила «я запишу карандашом».","speaker":7,"number":8},{"id":"old-14499","quote":"если что, это не вывалилась начинка, а такой ДЕКОР 😆💅💅💅","story":"Таня показала свой завтрак. Чат декор одобрил и тут же насыпал комплиментов.","memory":["table",14499,"Оценить декор"],"speaker":8,"number":9},{"id":"old-15710","quote":"Да и кто вообще решает когда четверг!? Если какао с корицей в чашке значит четверг🤣❤️","story":"На календаре была среда. В ответ от Тани прилетело «Поздравляю нас с днём четверга!»","speaker":9,"number":10},{"id":"old-16204","quote":"У меня тут сердечко из комочков корицы 😂","story":"У четвергового ритуала было продолжение. Чуть позже Вера написала «Кофе выпит- зарплата пришла😂».","memory":["coffee",16204,"Найти сердечко в чашке"],"speaker":10,"number":11},{"id":"old-18609","quote":"Никогда селедка еще не была так близка к тому, чтобы стать хищницей 🤣","story":"Наташа показала селёдку под шубой. У шубы оказался леопардовый принт.","memory":["battle",18606,"Посмотреть на хищницу"],"speaker":11,"number":12},{"id":"old-17902","quote":"Почему на кефире? - спросите вы. Потому что это должны были быть оладушки - отвечу я😁 но оладушки не вышли, вышла только запеканка🤣","story":"А запеканка получилась нежная. Яна на всякий случай ответила «Так и запишем!»","memory":["waffles",17901,"Что вышло вместо оладушек"],"speaker":12,"number":13},{"id":"old-17203","quote":"Боже храни друзей которые привозят контейнер с едой и не говорят со мной","story":"В ответ кто-то сразу захотел такой же набор еды. «Лучшие друзья», — написала Женя.","memory":["table",17203,"Заглянуть в контейнер"],"speaker":13,"number":14},{"id":"old-14033","quote":"В поисках естественного света пришлось залезть на стол 🫣","story":"У Маши в то утро было ещё одно открытие. Вчерашний утроворк оказался тренировкой мечты и сразу попал в закладки.","memory":["workouts",14033,"Посмотреть, что сняла Маша"],"speaker":14,"number":15},{"id":"old-18168","quote":"Солнце по талонам, у вас на сколько запись? У меня на конец мая...","story":"Катя спросила, куда дели солнце. Теперь хотя бы знаем, когда его ждать.","speaker":1,"number":16},{"id":"old-17112","quote":"Я была на пробежке, свет искала - не нашла. Теперь дома уже, в свете закатной лампы кривляюсь, нашелся свет)","story":"За плечами у Наташи пять километров. А Лена сразу нашла, где всё это время было солнце. Так и написала «Ты солнце!»","memory":["light",17112,"Увидеть домашний закат"],"speaker":15,"number":17},{"id":"old-19115","quote":"Никогда не бегала зимой осознанно, только если от кого-то или за кем-то 🤣","story":"Яна показала свой «беговой клуб», а Катя в ответ сняла прогулку по морозу.","memory":["walk",19115,"Прогуляться с Катей"],"speaker":16,"number":18},{"id":"old-17271","quote":"Имеется только одно видео с горы, потому что мне некогда даже снимать, я в кайфе )))","story":"Доча провела на горе девять часов. Пять каталась, ещё четыре тусовалась. Вот и всё расписание на день.","memory":["walk",17271,"На гору вместе с Дочей"],"speaker":17,"number":19},{"id":"old-14251","quote":"У нас как-то в беговом клубе было такое, что мы слипались в кофейне перед пробежкой и в итоге никуда не побежали 🤣","story":"За окном был ливень, так что остались пить кофе. Аня с подругой тоже ходили на кофе, но после первого километра.","speaker":11,"number":20},{"id":"old-18316","quote":"У меня кстати есть еще #итоги😁 семечки болгарского перца проросли😆","story":"У Оли уже своя маленькая оранжерея. А Наташе на фото показалось, что ростки прямо на лаваше.","memory":["results",18316,"Проверить, лаваш ли это"],"speaker":18,"number":21},{"id":"old-14955","quote":"Ребята, я заснула вечером и поставила ВМЕСТО будильника – таймер, я спала 1 час 17 минут 32 секунды 😅😅😅😅","story":"А у Маши наоборот. Собирается поставить таймер на еду и включает будильник.","speaker":19,"number":22},{"id":"old-17665","quote":"встали в 4 утра, часы говорят, что я не человек🙈😅","story":"В тот день Полина и Женя успели встретиться на пересадке в Цюрихе. Яна заступилась за часы. «Не пугай так часы, пожалуйста 😅»","memory":["results",17655,"Увидеть встречу в Цюрихе"],"speaker":20,"number":23},{"id":"old-14162","quote":"Я кстати заметила что вчера на корпоративе на каблуках (!!) выполнила дневную норму шагов, больше 10к😂","story":"А на улице ещё и гололёд! Женя предложила засчитывать шаги на каблуках вдвойне.","speaker":12,"number":24},{"id":"old-17768","quote":"Ну а как надо было? Морковкой и скиром обменяться? 😂","story":"Женя и Полина при встрече подарили друг другу шоколадки. Лена предложила ещё один вариант — обменяться тренировками.","speaker":21,"number":25},{"id":"old-17516","quote":"ИИ захватил мой мозг 😂😂 песня к нашему мультику готова! Пошли захватывать мир!","story":"Женя с Леной сделали мультик. После такого предложения Лена тут же ответила «Все! Погнали снимать сериал!»","memory":["film",17516,"Посмотреть мультик"],"speaker":7,"number":26},{"id":"old-18738","quote":"Пресс в огне 🔥 сажусь писать итоги, не отвлекайте авокадами","story":"Вера закончила основную как раз посреди спора об авокадо в оливье. Тася пошла искать рецепт, а у Наташи для такого случая нашлось фото.","memory":["pets",18735,"Что принесла Наташа"],"speaker":10,"number":27},{"id":"old-14421","quote":"Теперь мы с банкой едем на конференцию😁","story":"Таня уточнила, не конференция ли это банок. По версии Лены, в программе было обсуждение, в какую банку поместится больше кофе.","memory":["workouts",14421,"Познакомиться с делегацией"],"speaker":9,"number":28},{"id":"old-15884","quote":"Пусть тревоги унесут единороги, а хвори - хори.. Ща котик тебе наколдует","story":"Ася отправила Оле это заклинание. В ответ пришло «Спасибо 🙏🦄».","speaker":22,"number":29},{"id":"old-15035","quote":"Если у ребенка будет желание, может записать для нас концерт, а мы поддержим кружочками и лайками","story":"Оля предложила чату побыть зрительным залом. И тут Таня уточнила «Мероприятие у меня ))) расскажу вам стишок)))».","speaker":23,"number":30},{"id":"old-14362","quote":"Я прям любуюсь фотографией и улыбаюсь, такое тепло от неё исходит 🥹","story":"К Даше в гости приехала мама. Посмотрела на тренировку, не усидела на месте и сделала с дочкой целых две!","memory":["workouts",14361,"Посмотреть фото Даши с мамой"],"speaker":21,"number":31},{"id":"old-16745","quote":"Горячий как массаж пресса! Пряный как меню сезонки! Сладкий как поддержка чата!","story":"На веранде загадывали напиток, на который похожа сезонка. Дальше у Марины было «Сшибает с ног, как ОВ!»","speaker":25,"number":33},{"id":"old-17923","quote":"Пока писала, осознала, что результата больше, чем я еще утром думала.","story":"Сначала Света не знала, что написать без замеров и фотографий «до» и «после». А потом получилось целых шесть карточек!","memory":["results",17923,"Полистать Светины итоги"],"speaker":4,"number":34},{"id":"old-16497","quote":"И привет тем, кто грустит, что сделал не все, что собирался. Не грустите! просто продолжайте делать немножечко каждый день) Вас тоже люблю!","story":"В конце сезонки Тане захотелось продолжать в своём темпе. А Яна ответила «Я считаю, что поддерживать себя, а не забивать - это самый крутой итог!!»","memory":["results",16497,"Прочитать всё письмо Тани"],"speaker":8,"number":35}]};
const quizDetours=[
  ['trainer','Собрать тренера в зале движения'],
  ['light','Поймать свет в оранжерее'],
  ['gifts','Получить сердечки от кураторов']
];
let quizSession;
function whoSaid(){
  const {entries,chapters,speakers}=houseVoices, total=entries.length;
  const key='sekta.winter.who.2';
  const library=new Map([...entries,...houseVoices.former].map(q=>[q.id,q]));
  const rounds=chapters.map((_,i)=>entries.filter(q=>q.round===i));
  const shuffle=items=>{
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  function newGame(saved=[]){
    // Balance the position of correct answers and the frequency of alternative speakers.
    const pool=speakers.map((_,i)=>i),uses=pool.map(()=>0);
    const slots=shuffle(entries.map((_,i)=>i%4));
    let usedLast=[];
    const choices=entries.map(({speaker},index)=>{
      const distractors=shuffle(pool).filter(id=>id!==speaker)
        .sort((a,b)=>(uses[a]+Number(usedLast.includes(a)))-(uses[b]+Number(usedLast.includes(b))));
      const row=[speaker];
      for(const id of distractors){
        if(row.some(x=>speakers[x][0].split(' ')[0]===speakers[id][0].split(' ')[0]))continue;
        row.push(id);if(row.length===4)break;
      }
      row.shift();
      for(const id of row)uses[id]++;
      row.splice(slots[index],0,speaker);usedLast=row;return row;
    });
    return {choices,answers:[],at:0,saved};
  }
  function valid(s){
    return s && Number.isInteger(s.at) && s.at>=0 && s.at<=total &&
     Array.isArray(s.answers) && s.answers.length>=s.at && s.answers.length<=Math.min(total,s.at+1) &&
     Array.isArray(s.saved) && s.saved.every(id=>library.has(id)) &&
     Array.isArray(s.choices) && s.choices.length===total && s.choices.every((row,i)=>
       Array.isArray(row)&&row.length===4&&new Set(row).size===4&&row.includes(entries[i].speaker)&&
       row.every(n=>Number.isInteger(n)&&!!speakers[n])&&(i>=s.answers.length||row.includes(s.answers[i])));
  }
  let storage=true;
  try{
    const previous=JSON.parse(localStorage.getItem(key));
    if(valid(previous))quizSession=previous;
    else if(!valid(quizSession)){
      const old=JSON.parse(localStorage.getItem('sekta.winter.who.1'));
      if(Array.isArray(old?.saved)){
        const kept=old.saved.map(id=>library.has('old-'+id)?'old-'+id:id).filter(id=>library.has(id));
        quizSession=newGame([...new Set(kept)]);
      }
    }
  }catch{storage=false;}
  let game=valid(quizSession)?quizSession:newGame();
  function write(){
    quizSession=game;
    try{localStorage.setItem(key,JSON.stringify(game));storage=true;}catch{storage=false;}
  }
  write();
  const page=ns('section','album album-quiz'), bar=ns('nav','quiz-bar');
  const scene=ns('div','quiz-visual');scene.setAttribute('aria-hidden','true');
  const main=ns('div','quiz-main'),stage=ns('div','quiz-stage');
  const shelf=button('','quiz-shelf',()=>{collection=!collection;draw(true);});
  const exit=back('fireside','В каминную');
  bar.append(exit,shelf);
  const title=head('Кто это ','quiz-title');title.append(ns('em','','сказал?'));
  main.append(title,stage);page.append(scene,bar,main);root.append(page);
  let collection=false,mail=null;
  cleanup=()=>{if(mail?.open)mail.close();};
  function sendCard(id){
    if(mail?.open||!game.saved.length)return;
    const kept=game.saved.map(n=>library.get(n));
    mail=januaryCards.open(kept,id??game.saved.at(-1));
  }
  function launchCard(){
    const b=button('Открытка себе в январь','primary quiz-letter-open',()=>sendCard());
    b.prepend(ns('span','quiz-envelope','✉'));
    return b;
  }
  const status=ns('span','sr-only');status.setAttribute('role','status');page.append(status);
  function shelfLabel(){
    shelf.replaceChildren(image('assets/chrome-heart.webp',''),document.createTextNode(collection?'К игре':'Мои цитаты'),ns('span','',String(game.saved.length)));
    shelf.setAttribute('aria-expanded',String(collection));
  }
  function memory(q){
    if(!q.memory)return null;
    const [kind,id,label]=q.memory;
    const post=groups[kind].find(entry=>entry.id===id);
    const link=button(label,'quiz-media',()=>showItem(post,kind));
    const file=post.media[0];
    if(file?.poster){
      const thumb=ns('span','quiz-shot');
      thumb.append(image(file.poster,'','',true));
      if(file.kind==='video')thumb.classList.add('clip');
      link.prepend(thumb);
    }
    return link;
  }
  function saveButton(q){
    const heart=button('','quiz-save',()=>{
      const i=game.saved.indexOf(q.id);
      if(i<0){game.saved.push(q.id);status.textContent='Фраза добавлена в «Мои цитаты».';}
      else {game.saved.splice(i,1);status.textContent='Фраза убрана из «Моих цитат».';}
      write();shelfLabel();sync();
      if(!collection){
        const send=stage.querySelector('.quiz-quick-mail');
        if(send)send.hidden=!game.saved.includes(q.id);
      }
      if(collection){
        const y=scrollY;draw(false);window.scrollTo(0,y);
        (stage.querySelectorAll('.quiz-save')[Math.min(i,game.saved.length-1)]||stage.querySelector('button'))?.focus({preventScroll:true});
      }
    });
    function sync(){
      const saved=game.saved.includes(q.id);
      heart.setAttribute('aria-pressed',String(saved));
      heart.setAttribute('aria-label',saved?'Убрать из моих цитат':'Сохранить в мои цитаты');
      heart.replaceChildren(ns('span','',saved?'♥':'♡'),document.createTextNode(saved?'В моих цитатах':'Сохранить'));
    }
    sync();return heart;
  }
  function person(id){
    const who=ns('span','quiz-name'),[name,nick]=speakers[id];
    who.append(ns('strong','',name),ns('small','',nick));return who;
  }
  function detour(round){
    const [dest,label]=quizDetours[round];return anchor(label+'  →','#'+dest+'?via=quiz','quiz-visit');
  }
  function meter(q){
    const top=ns('div','quiz-progress');
    const words=ns('div','quiz-label');
    words.append(ns('span','','Раунд '+(q.round+1)+' из '+chapters.length+' · '+chapters[q.round][0]),ns('strong','',(game.at+1)+' / '+total));
    const lines=ns('div','quiz-lines');lines.setAttribute('aria-hidden','true');
    let n=0;
    for(const round of rounds){
      const group=ns('span');
      for(let j=0;j<round.length;j++){
        group.append(ns('i',n<game.answers.length?'answered':n===game.at?'now':''));n++;
      }
      lines.append(group);
    }
    top.append(words,lines);return top;
  }
  function question(q){
    const block=ns('div','quiz-slip');
    const quote=ns('blockquote',q.quote.length>115?'long':'',q.quote);quote.tabIndex=-1;
    const star=image('assets/rhinestone-star.webp','','quiz-star');
    block.append(quote,star);
    const options=ns('div','quiz-options');
    options.setAttribute('role','group');options.setAttribute('aria-label','Выбери автора фразы');
    game.choices[game.at].forEach((id,k)=>{
      const choice=button('','quiz-option',()=>{
        if(game.answers.length!==game.at||!choice.isConnected)return;
        game.answers.push(id);write();draw(true,true);
      });
      choice.append(ns('span','quiz-letter','АБВГ'[k]),person(id));options.append(choice);
    });
    const text=ns('p','quiz-caption',game.at===0?'Угадай, кто написал это в чате. После ответа можно сохранить фразу и сделать себе открытку в январь.':'');
    if(game.at>0&&game.at<total-1&&q===rounds[1][0]&&storage)text.textContent='Можно сделать паузу. Игра запомнит твой вопрос на этом устройстве.';
    stage.append(block,options);
    if(text.textContent)stage.append(text);
  }
  function answer(q){
    const chosen=game.answers[game.at],hit=chosen===q.speaker;
    const card=ns('article','quiz-answer');
    const result=ns('div','quiz-result');
    const flag=ns('span','quiz-hit',hit?'В точку!':'А это…');
    const credit=person(q.speaker);
    const tag=ns('div','quiz-person');
    tag.append(flag,credit);tag.tabIndex=-1;
    result.append(tag,saveButton(q));
    const body=ns('div','quiz-details');
    const quote=ns('blockquote','',q.quote);
    const context=ns('p','quiz-context',q.story);
    body.append(quote,context);
    const link=memory(q);if(link)body.append(link);
    if(!hit){
      const userChoice=ns('p','quiz-picked','Твой вариант — '+speakers[chosen][0]);
      body.append(userChoice);
    }
    const quick=button('Сделать открытку','quiz-quick-mail',()=>sendCard(q.id));
    quick.hidden=!game.saved.includes(q.id);
    card.append(result,body,quick);
    const controls=ns('div','quiz-controls');
    const last=entries[game.at+1]?.round!==q.round;
    const next=button(game.at===total-1?'Посмотреть результат':last?'Дальше · '+chapters[q.round+1][0]:'Следующая фраза  →','primary quiz-next',()=>{
      if(!next.isConnected||game.answers.length!==game.at+1)return;
      game.at++;write();draw(true);
    });
    controls.append(next);if(last)controls.append(detour(q.round));
    stage.append(card,controls);
  }
  function favourites(){
    const sub=ns('div','quiz-kept-top');
    sub.append(ns('h2','','Мои цитаты'),ns('p','',game.saved.length?
      (storage?'Выбери фразу, которую хочется взять с собой в январь.':'Сохрани открытку, пока открыта эта страница.'):
      'После ответа нажми на сердечко рядом с именем. Здесь можно будет выбрать любимую фразу и сделать себе открытку в январь.'));
    if(game.saved.length)sub.append(launchCard());
    stage.append(sub);
    for(const id of game.saved){
      const q=library.get(id);
      const note=ns('article','quiz-kept');
      const row=ns('div','quiz-result');row.append(person(q.speaker),saveButton(q));
      note.append(row,ns('blockquote','',q.quote),ns('p','quiz-context',q.story));
      const link=memory(q);if(link)note.append(link);
      note.append(button('На открытку','quiz-quick-mail',()=>sendCard(q.id)));
      stage.append(note);
    }
    stage.append(button('Вернуться к игре','primary quiz-next',()=>{collection=false;draw(true);}));
  }
  function finish(){
    const hits=entries.filter((q,i)=>game.answers[i]===q.speaker).length;
    const final=ns('article','quiz-finish');
    final.append(image('assets/chrome-heart.webp','','quiz-trophy'),ns('h2','','Вот и собрались все у камина!'),
      ns('p','quiz-score','Совпадений — '+hits+' из '+total),
      ns('p','','В декабре мы вешали телефон на ёлку, устраивали четверг по средам и напоминали друг другу, что можно дать себе время. Пусть в январе эти слова тоже будут под рукой.'),
      ns('p','','Спасибо, что ты здесь 💜'));
    if(game.saved.length)final.append(launchCard(),button('Перечитать мои цитаты','quiz-review',()=>{collection=true;draw(true);}));
    const actions=ns('div','quiz-controls');
    actions.append(anchor('Погулять по дому','#floor','primary quiz-next'),
      button('Сыграть ещё раз','quiz-visit',()=>{game=newGame(game.saved);write();draw(true);}));
    stage.append(final,actions);
  }
  function draw(focus=false,reveal=false){
    const q=entries[game.at];shelfLabel();
    const room=collection||!q?'fireside':chapters[q.round][1];
    if(scene.dataset.room!==room){scene.style.backgroundImage='url("assets/'+room+'.png")';scene.dataset.room=room;}
    stage.replaceChildren();
    page.classList.toggle('quiz-collection',collection);
    page.classList.toggle('quiz-answered',!collection&&game.answers.length>game.at);
    page.classList.toggle('quiz-complete',!collection&&!q);
    if(collection)favourites();
    else if(!q)finish();
    else {
      stage.append(meter(q));
      if(game.answers.length===game.at)question(q);else answer(q);
    }
    if(focus){
      window.scrollTo({top:0,behavior:'instant'});
      const target=stage.querySelector('.quiz-slip blockquote,.quiz-person,h2');
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});}
    }
    if(reveal&&!matchMedia(qMusic).matches)stage.querySelector('.quiz-answer')?.animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
  }
  draw();
}

function album(id,params){
  if(id==='quiz')return whoSaid();
  if(id==='gifts')return presents(params);
  const [name,owner,returnTo]=albums[id],items=groups[id]||[];
  const sec=ns('section','album album-'+id);const bar=ns('div','album-bar');
  bar.append(params.get('via')==='quiz'?back('quiz','К игре'):back(returnTo),ns('span','room-name',owner));
  const hero=ns('header','album-hero');
  const heading=head(name), intro=ns('div','album-intro');
  intro.append(bar,heading);if(features.intros[id])intro.append(ns('p','album-summary',features.intros[id]));
  hero.append(intro);sec.append(hero);root.append(sec);
  const body=ns('div','album-body');sec.append(body);
  sec.classList.add('from-'+returnTo);
  sec.style.setProperty('--hero','url("assets/'+rooms[returnTo].photo+'.png")');
  if(id==='radio')return radio(body,items);
  if(id==='bingo')return bingo(body);
  if(id==='trainer')trainer(body);
  if(id==='film')return movies(body,items);
  if(id==='talks')return veranda(body,items);
  if(id==='books')return books(body,items);
  if(id==='magazine')return magazine(body,items);
  if(id==='battle')return battle(body,items);
  if(id==='results'){
    const [opening,...stories]=items;
    const premiere=player(opening.media[0],opening.title);premiere.className='premiere';
    premiere.dataset.entry=opening.id;body.append(premiere);
    listing(body,stories,id,params);snowball(body);return;
  }
  if(id==='dances')danceFact(body);

  listing(body,items,id,params);
}
function render(){
  const old=lastRoute;lastRoute=location.hash;
  cleanup();cleanup=()=>{};silentMedia(root);closeViewer();root.replaceChildren();
  const [id,query]=location.hash.slice(1).split('?');

  if(id==='air'){location.replace('#bistro');return;}
  if(id==='bricks')brickScreen();
  else if(id==='home')facade();
  else if(id==='floor')map();
  else if(id==='first'||id==='second')legacy(id);
  else if(Object.hasOwn(rooms,id))room(id);
  else if(Object.hasOwn(albums,id))album(id,new URLSearchParams(query));
  else intro();
  document.title=(root.querySelector('h1')?.textContent||'Зимнее реалити')+' · #SEKTA';
  if(old){root.querySelector('h1')?.focus({preventScroll:true});window.scrollTo(0,0);}
}
function snowfall(){
  const layer=ns('div','snowfall');layer.setAttribute('aria-hidden','true');
  for(let i=0;i<42;i++){
    const dot=ns('i');const n=i+1;
    dot.style.cssText='--left:'+((n*43.7)%100)+'%;--size:'+(1+n%3*.65)+'px;--alpha:'+(0.28+n%4*.13)+';--duration:'+(9+n%9)+'s;--delay:-'+((n*7.9)%19)+'s;--wind:'+((n%6-2)*14)+'px';
    layer.append(dot);
  }
  document.body.append(layer);
}
snowfall();
window.addEventListener('hashchange',render);
render();
