'use strict';
const one=(q)=>document.querySelector(q);
const all=(q)=>Array.from(document.querySelectorAll(q));
const film=one('#film'),intro=one('.intro'),stage=one('.stage'),rail=one('#chapters');
const q=new URLSearchParams(location.search);
const copy={
  en:{
   edition:'A CONCEPT FILM',title:'Here, With You',watch:'Play film',chapters:'Chapters',share:'Copy link',download:'Download HD',
   copied:'Link copied',back:'Previous chapters',next:'Next chapters',
   story:'“Want to see the ocean with me?”',
   synopsis:'On a rainy platform, Xiaoman accepts an invitation. For a moment she sees the sunrise through the eyes of a friend at sea. What could they see together if a robotic avatar could travel farther than either of them?',
   disclosure:'Synthetic imagery and sound. A vision of future technology.',credits:'Production credits',direct:'Open MP4',error:'Unable to load the player.',
   names:['At the water’s edge','Capture, generate, replay','Wait with me','Shared perspectives','Rime, my robotic avatar','Under the same sky','Looking back at Earth','4.3 light-years away','OpenVision']
  },
  zh:{
   edition:'愿景短片',title:'此刻，与你',watch:'播放正片',chapters:'影片章节',share:'复制链接',download:'下载高清版',
   copied:'链接已复制',back:'上一组章节',next:'下一组章节',
   story:'「一起看海吗？」',
   synopsis:'雨夜的站台上，小满接受了朋友的邀请。隔着一片大海，她看见日出照亮了他脚下的船头。假如机械分身能去往人类尚未抵达的地方，他们又能一起看见什么？',
   disclosure:'本片采用合成影像与声音，呈现未来技术构想。',credits:'制作与素材署名',direct:'直接打开 MP4',error:'播放器暂时无法加载。',
   names:['一起看海吗？','采集、生成、播放','陪我等车吧','从两双眼睛，到整颗星球','霜，我的机械分身','同一片天空','抬头，就看见家','4.3 光年以外','OpenVision']
  },
  ja:{
   edition:'コンセプト映像',title:'今、あなたと',watch:'本編を再生',chapters:'チャプター',share:'リンクをコピー',download:'HD 保存',
   copied:'コピーしました',back:'前のチャプター',next:'次のチャプター',
   story:'「一緒に海を見ない？」',
   synopsis:'雨の夜、駅のホームにいるシャオマンに、海の上の友人から招待が届く。友人の目を通して、朝日が船首を照らす瞬間が見える。人間がまだ行けない場所まで機械の分身が行けたら、ふたりはどんな景色を一緒に見られるだろう。',
   disclosure:'合成した映像と音で、未来の技術を描いた作品です。',credits:'制作と素材のクレジット',direct:'MP4 を開く',error:'動画を読み込めませんでした。',
   names:['一緒に海を見ない？','撮影・生成・再生','一緒に電車を待って','ふたりの目から地球全体へ','機械の分身、リム','同じ空の下','見上げれば地球','4.3光年の彼方','OpenVision']
  },
  fr:{
   edition:'UN FILM CONCEPT',title:'Ici, avec toi',watch:'Voir le film',chapters:'Chapitres',share:'Copier le lien',download:'Télécharger en HD',
   copied:'Lien copié',back:'Chapitres précédents',next:'Chapitres suivants',
   story:'« On regarde la mer ensemble ? »',
   synopsis:'Sur un quai de gare, sous la pluie, Xiaoman accepte une invitation. Par les yeux d’un ami en mer, elle voit le soleil se lever à la proue de son bateau. Que pourraient-ils voir ensemble si un double robotique allait là où les humains ne se sont encore jamais rendus ?',
   disclosure:'Images et sons de synthèse pour imaginer les technologies de demain.',credits:'Générique et sources',direct:'Ouvrir le MP4',error:'Impossible de charger la vidéo.',
   names:['Au bord de l’eau','Capturer, générer, restituer','Attends avec moi','Des regards partagés','Rime, mon double robotique','Sous le même ciel','Regarder la Terre','À 4,3 années-lumière','OpenVision']
  },
  it:{
   edition:'UN CORTOMETRAGGIO',title:'Qui, con te',watch:'Guarda il film',chapters:'Capitoli',share:'Copia link',download:'Scarica in HD',
   copied:'Link copiato',back:'Capitoli precedenti',next:'Capitoli successivi',
   story:'«Guardiamo il mare insieme?»',
   synopsis:'Su una banchina sotto la pioggia, Xiaoman accetta un invito. Attraverso gli occhi di un amico in mare, vede l’alba illuminare la prua della barca. Che cosa potrebbero vedere insieme se un avatar robotico si spingesse dove nessun essere umano è ancora arrivato?',
   disclosure:'Immagini e suoni di sintesi per immaginare la tecnologia di domani.',credits:'Crediti e fonti',direct:'Apri MP4',error:'Impossibile caricare il film.',
   names:['In riva al mare','Acquisire, generare, riprodurre','Aspetta con me','Sguardi condivisi','Rime, il mio avatar robotico','Sotto lo stesso cielo','Uno sguardo alla Terra','A 4,3 anni luce','OpenVision']
  },
  ko:{
   edition:'콘셉트 단편',title:'지금, 너와 함께',watch:'본편 재생',chapters:'챕터',share:'링크 복사',download:'HD 다운로드',
   copied:'복사 완료',back:'이전 챕터',next:'다음 챕터',
   story:'“같이 바다 보러 갈래?”',
   synopsis:'비 내리는 밤, 기차를 기다리던 샤오만은 바다에 있는 친구의 초대를 받아들인다. 친구의 눈을 통해 아침 햇살이 뱃머리를 비추는 모습을 본다. 로봇 분신이 아직 사람이 가 보지 못한 곳까지 갈 수 있다면, 두 사람은 또 어떤 풍경을 함께 보게 될까?',
   disclosure:'합성 영상과 소리로 미래의 기술을 그린 작품입니다.',credits:'제작진과 자료 출처',direct:'MP4 열기',error:'동영상을 불러올 수 없습니다.',
   names:['바닷가에서','촬영, 생성, 재생','같이 기다려 줄래?','시선을 나누다','나의 로봇 분신, 라임','같은 하늘 아래','고개를 들면 보이는 지구','4.3광년 너머','OpenVision']
  }
};
const languageNames={en:'Language',zh:'语言',ja:'言語',ko:'언어',fr:'Langue',it:'Lingua'};
const supported=l=>Object.prototype.hasOwnProperty.call(copy,l);
const preferred=(navigator.languages||[navigator.language]).map(v=>v.toLowerCase().split('-')[0]).find(supported);
let lang=supported(q.get('lang'))?q.get('lang'):(preferred||'en');
const times=[0,27.417,47.583,55.625,68.625,97.292,109.792,135.792,149.792];
const pad=n=>String(n).padStart(2,'0');
const stamp=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const offset=Number((location.hash.match(/^#t=([0-9.]+)$/)||[])[1]||0);
let cue=offset>0 && offset<158.95?offset:0;
function cueCard(){
 const rime=cue>=68.625 && cue<82.625;
 intro.classList.toggle('rime',rime);
 one('#start time').textContent=cue?stamp(cue):'02:39';
 const jump={en:'Play from here',zh:'从这里播放',ja:'ここから再生',fr:'Voir à partir d’ici',it:'Riproduci da qui',ko:'여기서부터 재생'};
 one('[data-id="watch"]').textContent=cue?jump[lang]:copy[lang].watch;
 one('.edition [data-id="edition"]').textContent=rime?copy[lang].names[4]:copy[lang].edition;
}
let current=-1, timeout;
function reveal(k){
 const item=rail.children[k];
 const a=item.getBoundingClientRect(),b=rail.getBoundingClientRect();
 if(a.left<b.left-1||a.right>b.right+1)rail.scrollTo({left:rail.scrollLeft+a.left-b.left,behavior:motion()});
}
function mark(t){
 let k=0;
 times.forEach((s,i)=>{if(t+.001>=s)k=i});
 if(k===current)return;
 current=k;
 all('.chapter').forEach((it,i)=>it.setAttribute('aria-current',String(i===k)));
 reveal(k);
}
function arrows(){
 one('#back').disabled=rail.scrollLeft<3;
 one('#next').disabled=rail.scrollLeft+rail.clientWidth>rail.scrollWidth-3;
}
function watch(t){
 lastPlayhead=t;intentToPlay=true;
 intro.hidden=true;
 stage.classList.add('watching');
 one('#error').hidden=true;
 film.controls=true;
 if(t>0||film.ended||film.currentTime>0)film.currentTime=t;
 const playing=film.play();
 if(playing)playing.catch(err=>{
  if(film.error && !reloading)one('#error').hidden=false;
 });
 mark(t);
}
times.forEach((t,i)=>{
 const b=document.createElement('button');b.className='chapter';
 b.innerHTML='<span class="shot"><img width="480" height="204" alt="" src="film/scenes/'+(i+1)+'.jpg?v=2"><time>'+stamp(t)+'</time></span><span class="name"></span>';
 b.addEventListener('click',()=>{
  cue=t;
  history.replaceState(null,'',location.pathname+location.search+(t?'#t='+t:''));
  cueCard();
  watch(t);
  if(stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'start',behavior:motion()});
 });
 rail.appendChild(b);
});
function setLanguage(){
 const t=copy[lang],zh=lang==='zh';
 document.documentElement.lang=zh?'zh-CN':lang;
 document.title=t.title+' · OpenVision';
 all('[data-id]').forEach(el=>el.textContent=t[el.dataset.id]);
 all('.chapter .name').forEach((el,i)=>el.textContent=t.names[i]);
 ['back','next'].forEach(id=>one('#'+id).setAttribute('aria-label',t[id]));
 const locale=one('#locale');
 locale.value=lang;
 cueCard();
 locale.hidden=false;
 locale.setAttribute('aria-label',languageNames[lang]);
 film.setAttribute('aria-label',t.title);
 labelEdition();
 for(const tr of film.textTracks)tr.mode=(!zh && tr.language===lang)?'showing':'disabled';
}
one('#locale').addEventListener('change',event=>{
 lang=event.target.value;
 q.set('lang',lang);
 history.replaceState(null,'','?'+q.toString()+location.hash);
 setLanguage();
});
one('.arrows').hidden=false;
one('#back').onclick=()=>rail.scrollBy({left:-rail.clientWidth*.82,behavior:motion()});
one('#next').onclick=()=>rail.scrollBy({left:rail.clientWidth*.82,behavior:motion()});
rail.addEventListener('scroll',arrows,{passive:true});
window.addEventListener('resize',arrows);
intro.addEventListener('click',()=>watch(cue));
const settings={
 en:['Quality','Download','Full HD · H.264','4K · AV1','Playing in HD because this device could not open the 4K version.'],
 zh:['清晰度','下载','高清 · H.264','4K · AV1','此设备无法打开 4K 版，已切回高清播放。'],
 ja:['画質','保存','フル HD · H.264','4K · AV1','この端末では 4K を開けないため、HD に切り替えました。'],
 ko:['화질','다운로드','HD · H.264','4K · AV1','이 기기에서는 4K를 열 수 없어 HD로 전환했습니다.'],
 it:['Qualità','Scarica','Full HD · H.264','4K · AV1','Il dispositivo non ha aperto la versione in 4K. Riproduzione in HD.'],
 fr:['Qualité','Télécharger','Full HD · H.264','4K · AV1','La vidéo 4K ne s’ouvre pas sur cet appareil. Lecture en HD.']
};
const fileHD='film/here-with-you.mp4?v=2',fileUHD='film/here-with-you-4k.mp4?v=1';
const source=one('#film source');
const qualityMenu=one('#quality');
const canUHD=!!film.canPlayType('video/mp4; codecs="av01.0.12M.10, mp4a.40.2"');
let resolution='hd',lastPlayhead=0,reloading=false,fallback=false,intentToPlay=false;
function labelEdition(){
 const ui=settings[lang],uhd=resolution==='4k';
 qualityMenu.value=resolution;
 qualityMenu.setAttribute('aria-label',ui[0]);
 qualityMenu.title=ui[uhd?3:2];
 one('#save').href=uhd?fileUHD:fileHD;
 one('#save').download='OpenVision-Rime-'+(uhd?'4K-AV1':'HD')+'.mp4';
 one('#save').title=ui[1]+' · '+one('.masters a:'+(uhd?'last':'first')+'-child').textContent.replace(' ↓','');
 one('[data-id="download"]').textContent=qualityMenu.hidden?copy[lang].download:ui[1]+' '+(uhd?'4K':'HD');
 one('#format-notice').textContent=fallback?ui[4]:'';
 one('#format-notice').hidden=!fallback;
}
function edition(newResolution, position, resume){
 if(newResolution==='4k'&&!canUHD){newResolution='hd';fallback=true;}
 if(resolution===newResolution){labelEdition();return;}
 const wasPlaying=stage.classList.contains('watching');
 resolution=newResolution;
 if(resolution==='4k')q.set('quality','4k');else q.delete('quality');
 history.replaceState(null,'',location.pathname+(q.size?'?'+q.toString():'')+location.hash);
 reloading=true;
 lastPlayhead=position;
 intentToPlay=resume;
 source.src=resolution==='4k'?fileUHD:fileHD;
 film.preload=wasPlaying?'auto':'none';
 film.load();
 if(wasPlaying){
  if(position>0)film.currentTime=position;
  if(resume)watch(position);
 }
 labelEdition();
}
function sourceError(){
 if(resolution!=='4k'){one('#error').hidden=false;return;}
 fallback=true;
 qualityMenu.hidden=true;
 edition('hd',lastPlayhead,intentToPlay);
}
qualityMenu.hidden=!canUHD;
qualityMenu.addEventListener('change',()=>{
 fallback=false;
 edition(qualityMenu.value,film.currentTime,!film.paused&&!film.ended);
});
film.addEventListener('loadeddata',()=>{reloading=false;});
film.addEventListener('playing',()=>{intentToPlay=true;});
film.addEventListener('pause',()=>{if(!reloading)intentToPlay=false;});
film.addEventListener('timeupdate',()=>{
 if(!reloading){lastPlayhead=film.currentTime;mark(film.currentTime);}
});
film.addEventListener('error',sourceError);
source.addEventListener('error',sourceError);
film.addEventListener('ended',()=>{
 intro.hidden=false;film.controls=false;cue=0;cueCard();stage.classList.remove('watching');
 if(location.hash.startsWith('#t='))history.replaceState(null,'',location.pathname+location.search);
 mark(0);
});
if(navigator.clipboard){
 one('#share').hidden=false;
 one('#share').onclick=async()=>{
  const url=new URL(location.pathname,location.origin);
  url.searchParams.set('lang',lang);
  if(cue)url.hash='t='+cue;
  if(resolution==='4k')url.searchParams.set('quality','4k');
  try{
   await navigator.clipboard.writeText(url.href);
   const label=one('[data-id="share"]');
   label.textContent=copy[lang].copied;
   one('#share').classList.add('copied');
   clearTimeout(timeout);
   timeout=setTimeout(()=>{label.textContent=copy[lang].share;one('#share').classList.remove('copied');},1800);
  }catch{window.prompt(copy[lang].share,url.href)}
 };
}
if(q.get('quality')==='4k')edition('4k',0,false);
setLanguage();intro.hidden=false;film.controls=false;
mark(cue);arrows();
