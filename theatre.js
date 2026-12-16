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
  }
};
let lang=q.get('lang')==='zh'?'zh':q.get('lang')==='en'?'en':navigator.language.startsWith('zh')?'zh':'en';
const times=[0,27.417,47.583,55.625,68.625,97.292,109.792,135.792,149.792];
const pad=n=>String(n).padStart(2,'0');
const stamp=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const offset=Number((location.hash.match(/^#t=([0-9.]+)$/)||[])[1]||0);
let cue=offset>0 && offset<158.95?offset:0;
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
 intro.hidden=true;
 stage.classList.add('watching');
 one('#error').hidden=true;
 film.controls=true;
 if(t>0||film.ended||film.currentTime>0)film.currentTime=t;
 const playing=film.play();
 if(playing)playing.catch(err=>{
  if(err.name==='NotSupportedError' || film.error)one('#error').hidden=false;
 });
 mark(t);
}
times.forEach((t,i)=>{
 const b=document.createElement('button');b.className='chapter';
 b.innerHTML='<span class="shot"><img width="480" height="204" alt="" src="film/scenes/'+(i+1)+'.jpg"><time>'+stamp(t)+'</time></span><span class="name"></span>';
 b.addEventListener('click',()=>{
  watch(t);
  if(stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'start',behavior:motion()});
 });
 rail.appendChild(b);
});
function setLanguage(){
 const t=copy[lang],zh=lang==='zh';
 document.documentElement.lang=zh?'zh-CN':'en';
 document.title=t.title+' · OpenVision';
 all('[data-id]').forEach(el=>el.textContent=t[el.dataset.id]);
 all('.chapter .name').forEach((el,i)=>el.textContent=t.names[i]);
 ['back','next'].forEach(id=>one('#'+id).setAttribute('aria-label',t[id]));
 one('#locale').textContent=zh?'EN':'中文';
 one('#locale').lang=zh?'en':'zh-CN';
 one('#locale').href='?lang='+(zh?'en':'zh');
 for(const tr of film.textTracks)tr.mode=(!zh && tr.language==='en')?'showing':'disabled';
}
one('#locale').addEventListener('click',e=>{
 e.preventDefault();lang=lang==='zh'?'en':'zh';
 history.replaceState(null,'','?lang='+lang+location.hash);
 setLanguage();
});
one('.arrows').hidden=false;
one('#back').onclick=()=>rail.scrollBy({left:-rail.clientWidth*.82,behavior:motion()});
one('#next').onclick=()=>rail.scrollBy({left:rail.clientWidth*.82,behavior:motion()});
rail.addEventListener('scroll',arrows,{passive:true});
window.addEventListener('resize',arrows);
intro.addEventListener('click',()=>watch(cue));
film.addEventListener('timeupdate',()=>mark(film.currentTime));
film.addEventListener('error',()=>one('#error').hidden=false);
film.querySelector('source').addEventListener('error',()=>one('#error').hidden=false);
film.addEventListener('ended',()=>{
 intro.hidden=false;film.controls=false;cue=0;stage.classList.remove('watching');
});
if(navigator.clipboard){
 one('#share').hidden=false;
 one('#share').onclick=async()=>{
  const url=new URL(location.pathname,location.origin);
  if(q.has('lang')||location.search)url.searchParams.set('lang',lang);
  try{
   await navigator.clipboard.writeText(url.href);
   const label=one('[data-id="share"]');
   label.textContent=copy[lang].copied;
   clearTimeout(timeout);
   timeout=setTimeout(()=>label.textContent=copy[lang].share,1800);
  }catch{window.prompt(copy[lang].share,url.href)}
 };
}
setLanguage();intro.hidden=false;film.controls=false;
mark(cue);arrows();
