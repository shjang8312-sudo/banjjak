/* 정원이의 꽃정원 놀이터: 추가 게임 7개 (모두 하·중·상 난이도) */
{
const {$,tone,yay,wrong,addStar,pick,rnd,ico,KS,NM,A,img,SONGS,names,go,hooks}=BJ;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const cheer=t=>{const c=pick(KS);return ico(c)+NM[c]+': '+t};
const win=(el,lv,t)=>{el.innerHTML=cheer(t||pick(['정원이 최고!','우와, 다 했어!','정말 대단해!']));yay();for(let i=0;i<=lv;i++)addStar()};

/* 그림 기호 */
document.getElementById('defs').insertAdjacentHTML('beforeend',`
<symbol id="g-heart" viewBox="0 0 64 64"><path d="M32 56S6 40 6 22c0-9 7-15 14-15 6 0 10 4 12 8 2-4 6-8 12-8 7 0 14 6 14 15 0 18-26 34-26 34z" fill="currentColor"/><ellipse cx="20" cy="20" rx="5" ry="3" fill="#fff" opacity=".5"/></symbol>
<symbol id="g-flower" viewBox="0 0 64 64"><g fill="currentColor"><circle cx="32" cy="16" r="12"/><circle cx="47" cy="28" r="12"/><circle cx="41" cy="46" r="12"/><circle cx="23" cy="46" r="12"/><circle cx="17" cy="28" r="12"/></g><circle cx="32" cy="32" r="9" fill="#ffd23f"/></symbol>
<symbol id="g-apple" viewBox="0 0 64 64"><path d="M32 18c-6-5-20-4-22 10-2 13 8 28 16 28 3 0 4-1.5 6-1.5s3 1.5 6 1.5c8 0 18-15 16-28-2-14-16-15-22-10z" fill="#ff4d4d"/><path d="M32 19c0-6 2-10 5-12" stroke="#7a4b20" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M35 12c5-6 12-5 14-3-3 5-9 6-14 3z" fill="#5cc96b"/></symbol>
<symbol id="g-sun" viewBox="0 0 64 64"><g stroke="#ffb020" stroke-width="5" stroke-linecap="round"><path d="M32 3v9M32 52v9M3 32h9M52 32h9M11 11l6 6M47 47l6 6M11 53l6-6M47 17l6-6"/></g><circle cx="32" cy="32" r="15" fill="#ffd23f"/></symbol>
<symbol id="g-moon" viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 40A22 22 0 0 1 40 6z" fill="#ffe27a"/><circle cx="30" cy="40" r="3" fill="#f2c94c"/></symbol>
<symbol id="g-butterfly" viewBox="0 0 64 64"><g fill="currentColor"><ellipse cx="18" cy="24" rx="14" ry="16"/><ellipse cx="46" cy="24" rx="14" ry="16"/><ellipse cx="20" cy="46" rx="10" ry="11"/><ellipse cx="44" cy="46" rx="10" ry="11"/></g><rect x="29" y="14" width="6" height="40" rx="3" fill="#20304a"/><path d="M30 15l-6-9M34 15l6-9" stroke="#20304a" stroke-width="2.5" stroke-linecap="round"/></symbol>
<symbol id="g-tree" viewBox="0 0 64 64"><rect x="27" y="36" width="10" height="26" rx="3" fill="#9a6235"/><circle cx="32" cy="24" r="20" fill="#3fae4f"/><circle cx="22" cy="18" r="6" fill="#6fd17a"/></symbol>
<symbol id="g-cloud" viewBox="0 0 64 64"><g fill="#fff"><circle cx="20" cy="38" r="12"/><circle cx="34" cy="30" r="15"/><circle cx="48" cy="38" r="11"/><rect x="18" y="38" width="32" height="12"/></g></symbol>
<symbol id="g-ball" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="currentColor"/><path d="M10 26c14 8 30 8 44 0" stroke="#fff" stroke-width="5" fill="none"/><circle cx="22" cy="20" r="5" fill="#fff" opacity=".5"/></symbol>
<symbol id="g-berry" viewBox="0 0 64 64"><path d="M32 60C16 50 10 36 12 26c2-8 12-10 20-8 8-2 18 0 20 8 2 10-4 24-20 34z" fill="#ff3b5c"/><g fill="#ffe27a"><circle cx="24" cy="30" r="2"/><circle cx="36" cy="28" r="2"/><circle cx="30" cy="40" r="2"/><circle cx="42" cy="38" r="2"/><circle cx="22" cy="42" r="2"/></g><path d="M20 18l12 6 12-6-12-8z" fill="#3fae4f"/></symbol>
<symbol id="g-candle" viewBox="0 0 64 64"><path d="M32 4c6 8 7 13 0 18-7-5-6-10 0-18z" fill="#ffb020"/><rect x="25" y="22" width="14" height="40" rx="4" fill="#7fd3ff"/><path d="M25 32l14-6M25 44l14-6M25 56l14-6" stroke="#fff" stroke-width="4"/></symbol>`);

/* 공통 스타일 */
document.head.insertAdjacentHTML('beforeend',`<style>
.gview{padding:0 14px 14px;gap:10px;overflow-y:auto}
.gbox{background:var(--card);border-radius:24px;box-shadow:0 6px 0 rgba(0,0,0,.16);padding:12px}
.ginfo{text-align:center;font-size:19px;min-height:30px;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}
.ginfo svg{width:34px;height:34px}
.gview>.ginfo{background:var(--card);border-radius:16px;padding:6px 12px}
.lvseg button{min-width:84px}
.mgrid{display:grid;gap:8px;width:min(100%,560px);margin:0 auto}
.mcard{aspect-ratio:1;border-radius:16px;background:#ff8fbf;box-shadow:0 4px 0 #d9608f;display:grid;place-items:center;padding:8%;transition:transform .2s}
.mcard svg{width:100%;height:100%;display:none}
.mcard::after{content:"?";color:#fff;font-size:clamp(22px,7vw,40px)}
.mcard.up,.mcard.done{background:#fff;box-shadow:0 4px 0 #ccc}.mcard.up svg,.mcard.done svg{display:block}.mcard.up::after,.mcard.done::after{content:none}
.mcard.done{opacity:.55}
.pics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:10px}
.pics svg{width:100%;height:auto;border-radius:18px;background:#bfeaff;box-shadow:0 5px 0 rgba(0,0,0,.16);touch-action:manipulation}
.holes{display:grid;gap:10px;width:min(100%,460px);margin:0 auto}
.hole{aspect-ratio:1.1;border-radius:50%/40%;background:radial-gradient(ellipse at 50% 70%,#5a3a1e 0 45%,#7a5230 46% 60%,transparent 61%);position:relative;overflow:hidden}
.mole{background:none;padding:0;position:absolute;left:8%;right:8%;bottom:-90%;height:88%;transition:bottom .18s;display:flex;flex-direction:column;align-items:center}
.mole.up{bottom:6%}
.mole svg{width:70%;height:auto}
.mole b{font-weight:400;background:#fff;border-radius:12px;padding:0 10px;font-size:clamp(20px,6vw,30px);margin-top:-6px;box-shadow:0 3px 0 rgba(0,0,0,.2);white-space:nowrap}
.mole.hit b{background:var(--grass);color:#fff}.mole.miss b{background:#ffb3b3}
.qbig{font-size:clamp(26px,7vw,40px);text-align:center}
.deco svg.cake{width:100%;max-width:440px;display:block;margin:0 auto;touch-action:manipulation}
.items{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.items button{width:50px;height:50px;border-radius:14px;background:var(--card);padding:4px;box-shadow:0 4px 0 rgba(0,0,0,.16)}
.items button svg{width:100%;height:100%}
.items button.sel{outline:4px solid var(--pink);outline-offset:1px}
.creams button{width:44px;height:44px;border-radius:50%;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.petbox{display:flex;flex-direction:column;align-items:center;gap:6px}
.petbox .pet{transition:width .4s,height .4s;cursor:pointer}
.bar{width:min(100%,280px);height:20px;border-radius:10px;background:#eee;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#ff8a3d,#ffd23f,#5cc96b);transition:width .4s}
.say{background:#fff;border-radius:16px;padding:6px 14px;box-shadow:0 3px 0 rgba(0,0,0,.12);min-height:36px;text-align:center}
.maze{width:min(100%,58dvh,520px);aspect-ratio:1;margin:0 auto;display:block;border-radius:16px;background:#fff;touch-action:none}
.arrows{display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center}
.arrows button{height:56px;border-radius:16px;background:var(--card);font-size:26px;box-shadow:0 4px 0 rgba(0,0,0,.16)}
.slide{display:grid;gap:6px;width:min(100%,55dvh,420px);margin:0 auto}
.slide button{aspect-ratio:1;border-radius:14px;background:var(--sun);font-size:clamp(24px,8vw,40px);box-shadow:0 4px 0 #d9a400}
.slide button.e{background:transparent;box-shadow:none}
.jig{display:grid;gap:3px;width:min(100%,55dvh,440px);margin:0 auto;background:#5b4a9e;padding:3px;border-radius:14px}
.jig button{padding:0;aspect-ratio:1;background:#fff;display:block;border-radius:4px;overflow:hidden}
.jig button svg{width:100%;height:100%;display:block}
.jig button.sel{outline:4px solid var(--pink);outline-offset:-4px}
.keys{display:flex;gap:5px;height:clamp(150px,34dvh,260px);width:min(100%,640px);margin:0 auto}
.keys button{flex:1;border-radius:0 0 16px 16px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px;font-size:clamp(15px,4vw,22px);box-shadow:0 6px 0 rgba(0,0,0,.2);transition:transform .08s,filter .08s;color:#20304a}
.keys button.on{transform:translateY(5px);filter:brightness(1.25);box-shadow:0 1px 0 rgba(0,0,0,.2)}
.keys button.hint{outline:5px solid #fff;outline-offset:-5px;animation:pulse .7s infinite alternate}
@keyframes pulse{to{filter:brightness(1.3)}}
.songline{font-size:20px;text-align:center;letter-spacing:2px;background:var(--card);border-radius:16px;padding:6px 10px}.songline:empty{display:none}
@media (max-aspect-ratio:1/1){#sling .stage{flex:none;aspect-ratio:680/590;min-height:0}}
#sling .tip{top:52px;font-size:15px;color:#20304a}
.songline .now{color:var(--pink);text-decoration:underline}
</style>`);

/* 하·중·상 버튼 */
function lvSeg(onChange,start=0){const d=document.createElement('div');d.className='seg lvseg';
 d.innerHTML=['하 (쉬움)','중 (보통)','상 (어려움)'].map((t,i)=>`<button data-l="${i}" class="${i===start?'sel':''}">${t}</button>`).join('');
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;d.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));onChange(+b.dataset.l)};return d}
function subSeg(list,onChange){const d=document.createElement('div');d.className='seg';
 d.innerHTML=list.map((t,i)=>`<button data-i="${i}" class="${i?'':'sel'}">${t}</button>`).join('');
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;d.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));onChange(+b.dataset.i)};return d}

/* 홈 타일과 화면 만들기 */
const tiles=document.querySelector('.tiles'),main=document.querySelector('main');
function addGame(id,title,sub,color,pic,song){names[id]=title;SONGS[id]=song;
 const t=document.createElement('button');t.className='tile';t.innerHTML=`<svg viewBox="0 0 220 120">${pic}</svg><b style="color:${color}">${title}</b><small>${sub}</small>`;t.onclick=()=>go(id);tiles.appendChild(t);
 const s=document.createElement('section');s.className='view gview';s.id=id;main.appendChild(s);return s}
const U=(id,x,y,w,c)=>`<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${w}"${c?` color="${c}"`:''}/>`;

/* 1. 같은 그림 찾기 */
{const S=addGame('memory','같은 그림 찾기','카드를 뒤집어 짝을 찾아요','#e0457f',
 `<rect x="30" y="14" width="50" height="66" rx="10" fill="#ff8fbf"/><rect x="88" y="10" width="50" height="66" rx="10" fill="#fff" stroke="#eee" stroke-width="3"/>${U('cat',93,20,40)}<rect x="146" y="14" width="50" height="66" rx="10" fill="#fff" stroke="#eee" stroke-width="3"/>${U('cat',151,24,40)}<text x="55" y="58" text-anchor="middle" font-size="30" fill="#fff" font-family="Jua">?</text>`,
 {bpm:116,w:'triangle',m:'C5 E5 G5 E5 C5 . G4 . D5 F5 A5 F5 D5 . B4 . E5 G5 C6 G5 E5 . C5 . D5 . G4 . C5 . . .',b:'C3 G2 C3 G2'});
 const FACES=[...KS,'star','g-heart','g-flower','g-apple','g-sun','g-moon'],FC={'g-heart':'#ff5fa2','g-flower':'#9a6cff'};
 let lv=0,open=[],lock=false,moves=0,left=0;
 const info=document.createElement('div');info.className='ginfo';const grid=document.createElement('div');grid.className='mgrid';
 const again=document.createElement('button');again.className='chip';again.textContent='새 게임';again.style.margin='0 auto';again.onclick=()=>start();
 S.append(lvSeg(l=>{lv=l;start()}),info,grid,again);
 function start(){const pairs=[3,6,10][lv],cols=[3,4,5][lv];moves=0;left=pairs;open=[];lock=false;
  const f=shuf(shuf(FACES.slice()).slice(0,pairs).flatMap(x=>[x,x]));grid.style.gridTemplateColumns=`repeat(${cols},1fr)`;
  grid.innerHTML=f.map(k=>`<button class="mcard" data-k="${k}" aria-label="카드"><svg${FC[k]?` color="${FC[k]}"`:''}><use href="#${k}"/></svg></button>`).join('');
  info.textContent=`같은 그림 두 장을 찾아요. 짝 ${pairs}개!`}
 grid.onclick=e=>{const b=e.target.closest('.mcard');if(!b||lock||b.classList.contains('up')||b.classList.contains('done'))return;
  b.classList.add('up');tone(600+open.length*200,.08,'triangle');open.push(b);if(open.length<2)return;moves++;
  const[a,c]=open;if(a.dataset.k===c.dataset.k){setTimeout(()=>{a.classList.add('done');c.classList.add('done');tone(880,.15,'triangle')},250);open=[];left--;
   if(!left)setTimeout(()=>win(info,lv,`${moves}번 만에 다 찾았어! 정원이 기억력 최고!`),400);else info.textContent=`잘했어요! 남은 짝 ${left}개`}
  else{lock=true;setTimeout(()=>{a.classList.remove('up');c.classList.remove('up');open=[];lock=false},900)}};
 hooks.memory=()=>{if(!grid.children.length)start()}}

/* 2. 다른 그림 찾기 */
{const S=addGame('spot','다른 그림 찾기','두 그림에서 다른 곳을 콕!','#1a8fd0',
 `<rect x="14" y="16" width="90" height="70" rx="10" fill="#bfeaff"/><rect x="116" y="16" width="90" height="70" rx="10" fill="#bfeaff"/><rect x="14" y="66" width="90" height="20" fill="#7fd36a"/><rect x="116" y="66" width="90" height="20" fill="#7fd36a"/>${U('g-flower',30,46,26,'#ff5fa2')}${U('g-flower',132,46,26,'#9a6cff')}${U('g-sun',70,20,26)}${U('g-sun',172,20,26)}<circle cx="145" cy="59" r="17" fill="none" stroke="#e0303a" stroke-width="3"/>`,
 {bpm:100,w:'sine',m:'G5 . E5 . C5 . E5 . F5 . D5 . B4 . D5 . E5 . C5 . A4 . C5 . D5 . . . G4 . . .',b:'C3 G2 A2 G2'});
 const COL=['#ff5fa2','#ff8a3d','#9a6cff','#2fb4f0','#ffd23f','#ff4d4d','#5cc96b'];
 let lv=0,diffs=[],found=0;
 const info=document.createElement('div');info.className='ginfo';const pics=document.createElement('div');pics.className='pics';
 const again=document.createElement('button');again.className='chip';again.textContent='새 그림';again.style.margin='0 auto';again.onclick=()=>start();
 S.append(lvSeg(l=>{lv=l;start()}),info,pics,again);
 const draw=o=>o.gone?'':o.k==='g-cloud'||o.k==='g-sun'||o.k==='g-tree'||KS.includes(o.k)?U(o.k,o.x-o.s/2,o.y-o.s/2,o.s):U(o.k,o.x-o.s/2,o.y-o.s/2,o.s,o.c);
 function start(){const n=[10,13,16][lv],nd=[3,5,7][lv];found=0;const objs=[];const cells=shuf([...Array(24).keys()]);
  objs.push({k:'g-sun',x:rnd(30,270),y:30,s:40});objs.push({k:'g-cloud',x:rnd(40,260),y:rnd(28,50),s:44});
  for(let i=0;i<n;i++){const c=cells[i],cx=c%6,cy=Math.floor(c/6);const k=pick(['g-flower','g-flower','g-butterfly','g-ball','g-heart','g-tree',...KS]);
   objs.push({k,x:25+cx*50+rnd(-8,8),y:70+cy*34+rnd(-5,5),s:k==='g-tree'?48:KS.includes(k)?38:28,c:['g-flower','g-butterfly','g-ball','g-heart'].includes(k)?pick(COL):undefined})}
  const B=objs.map(o=>({...o}));diffs=[];
  shuf([...Array(objs.length).keys()]).slice(0,nd).forEach(i=>{const o=B[i],t=rnd(0,2);
   if(t===0&&o.c){o.c=pick(COL.filter(c=>c!==o.c))}else if(t===1&&KS.includes(o.k)){o.k=pick(KS.filter(k=>k!==o.k))}else if(t===2||!o.c){o.gone=true}else{o.s*=1.6}
   diffs.push({x:o.x,y:o.y,r:Math.max(o.s,objs[i].s)/2+6,ok:false})});
  const bg='<rect width="300" height="200" fill="#bfeaff"/><rect y="60" width="300" height="140" fill="#8fdc6e"/>';
  pics.innerHTML=[objs,B].map((L,j)=>`<svg viewBox="0 0 300 200" data-j="${j}">${bg}${L.map(draw).join('')}<g class="marks"></g></svg>`).join('');
  info.textContent=`다른 곳 ${nd}군데를 찾아요!`}
 pics.onclick=e=>{const sv=e.target.closest('svg[data-j]');if(!sv||found===diffs.length)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());
  const d=diffs.find(d=>!d.ok&&Math.hypot(d.x-p.x,d.y-p.y)<d.r+6);
  if(d){d.ok=true;found++;pics.querySelectorAll('.marks').forEach(m=>m.insertAdjacentHTML('beforeend',`<circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="none" stroke="#e0303a" stroke-width="4"/>`));tone(880,.12,'triangle');
   if(found===diffs.length)win(info,lv,'다 찾았어! 정원이 눈이 반짝반짝!');else info.textContent=`찾았다! 남은 곳 ${diffs.length-found}군데`}
  else{wrong();sv.querySelector('.marks').insertAdjacentHTML('beforeend',`<text x="${p.x}" y="${p.y+7}" text-anchor="middle" font-size="22" fill="#e0303a" opacity=".8">×</text>`)}};
 hooks.spot=()=>{if(!pics.children.length)start()}}

/* 3. 두더지 잡기 (숫자 / 한글) */
{const S=addGame('mole','두더지 잡기','정답을 든 친구를 콕!','#9a6235',
 `<ellipse cx="60" cy="96" rx="40" ry="14" fill="#5a3a1e"/><ellipse cx="160" cy="96" rx="40" ry="14" fill="#5a3a1e"/>${U('dog',130,36,60)}<rect x="142" y="78" width="36" height="20" rx="8" fill="#fff"/><text x="160" y="94" text-anchor="middle" font-family="Jua" font-size="16" fill="#20304a">7</text><text x="60" y="50" text-anchor="middle" font-family="Jua" font-size="26" fill="#e0457f">3+4</text>`,
 {bpm:144,w:'square',m:'C5 . C5 G4 C5 . E5 . D5 . D5 B4 D5 . G5 . C5 . E5 G5 E5 C5 D5 . G4 . G4 . C5 . . .',b:'C3 G2 C3 G2'});
 const WORDS=['고양이','강아지','토끼','다람쥐','사과','나비','무지개','기차','비행기','바나나','딸기','포도','하늘','구름','자동차','코끼리','호랑이','거북이','꽃밭','우산','연필','시계','모자','양말','피아노','도서관','놀이터','수박','오리','병아리'];
 const SYL=[...new Set(WORDS.join(''))];
 let lv=0,kind=0,q=null,hits=0,goal=10,timer=null,holes=[],lastOk=0,running=false;
 const top=document.createElement('div');top.className='gbox';top.innerHTML='<div class="qbig"></div><div class="ginfo"></div>';
 const field=document.createElement('div');field.className='holes';
 const startB=document.createElement('button');startB.className='push';startB.textContent='시작!';startB.style.margin='0 auto';startB.onclick=()=>begin();
 S.append(subSeg(['숫자','한글'],i=>{kind=i;reset()}),lvSeg(l=>{lv=l;reset()}),top,field,startB);
 const Q=top.firstChild,I=top.lastChild;
 function newQ(){if(kind===0){let a,b,o;if(lv===0){a=rnd(1,5);b=rnd(1,5);o='+'}else if(lv===1){o=pick(['+','-']);a=rnd(5,15);b=rnd(1,o==='-'?a-1:9)}else{o=pick(['+','-','×']);if(o==='×'){a=rnd(2,9);b=rnd(2,5)}else{a=rnd(10,40);b=rnd(1,o==='-'?a-1:30)}}
   const ans=o==='+'?a+b:o==='-'?a-b:a*b;q={t:`${a} ${o} ${b} = ?`,ans:String(ans),bad:()=>String(Math.max(0,ans+pick([-3,-2,-1,1,2,3,10,-10].filter(x=>ans+x>=0))))}}
  else{const w=pick(WORDS.filter(w=>lv===2?w.length>=3:true)),i=lv===0?0:rnd(0,w.length-1),s=w[i];
   q={t:lv===0?`'${s}'를 찾아요 (${w})`:`${[...w].map((c,j)=>j===i?'□':c).join('')} 빈칸에 들어갈 글자는?`,ans:s,bad:()=>pick(SYL.filter(c=>c!==s))}}
  Q.textContent=q.t}
 function reset(){running=false;clearInterval(timer);hits=0;const n=lv===0?6:9;field.style.gridTemplateColumns='repeat(3,1fr)';
  field.innerHTML=Array.from({length:n},()=>`<div class="hole"><button class="mole" aria-label="친구"><svg viewBox="0 0 64 64"></svg><b></b></button></div>`).join('');holes=[...field.querySelectorAll('.mole')];
  newQ();I.textContent=`시작을 누르면 친구들이 쏙쏙 나와요. ${goal}번 맞히면 성공!`;startB.hidden=false}
 function begin(){if(running)return;running=true;startB.hidden=true;hits=0;I.textContent=`맞힌 수 0 / ${goal}`;lastOk=0;
  const life=[2400,1800,1300][lv];timer=setInterval(()=>{if(BJ.cur!=='mole'){running=false;clearInterval(timer);startB.hidden=false;return}spawn(life)},[900,700,520][lv])}
 function spawn(life){const free=holes.filter(h=>!h.classList.contains('up'));if(!free.length)return;const h=pick(free);
  const visOk=holes.some(x=>x.classList.contains('up')&&x.dataset.v===q.ans);const ok=!visOk&&(Math.random()<.45||++lastOk>2);if(ok)lastOk=0;
  const v=ok?q.ans:q.bad();h.dataset.v=v;h.className='mole up';const k=pick(KS);h.querySelector('svg').innerHTML=`<use href="#${k}"/>`;h.querySelector('b').textContent=v;
  clearTimeout(h._t);h._t=setTimeout(()=>h.classList.remove('up'),life)}
 field.onclick=e=>{const h=e.target.closest('.mole');if(!h||!running||!h.classList.contains('up'))return;
  if(h.dataset.v===q.ans){h.classList.add('hit');tone(1000,.1,'square',.06);hits++;setTimeout(()=>h.className='mole',250);holes.forEach(x=>{if(x!==h)x.classList.remove('up')});
   if(hits>=goal){running=false;clearInterval(timer);win(I,lv,'두더지 대장 정원이!');startB.hidden=false;startB.textContent='한 번 더!'}else{I.textContent=`맞힌 수 ${hits} / ${goal}`;newQ()}}
  else{h.classList.add('miss');wrong();setTimeout(()=>h.className='mole',300)}};
 hooks.mole=()=>{if(!holes.length)reset()}}

/* 4. 케이크 꾸미기 */
{const S=addGame('deco','케이크 꾸미기','자유롭게, 또는 미션대로','#ff5fa2',
 `<ellipse cx="110" cy="104" rx="80" ry="10" fill="#ddd"/><rect x="40" y="62" width="140" height="40" rx="10" fill="#ffd1e3"/><rect x="62" y="30" width="96" height="36" rx="10" fill="#fff1f6"/>${U('g-candle',96,2,28)}${U('g-berry',60,64,24)}${U('g-berry',140,64,24)}${U('g-heart',100,70,22,'#ff5fa2')}`,
 {bpm:104,w:'triangle',m:'C5 . E5 . G5 . A5 G5 . . E5 . C5 . . . D5 . F5 . A5 . B5 A5 . . F5 . D5 . . .',b:'C3 A2 F2 G2'});
 const ITEMS=[['g-berry','딸기'],['g-candle','초'],['star','별'],['g-heart','하트'],['g-flower','꽃'],...KS.map(k=>[k,NM[k]])],IC={'g-heart':'#ff5fa2','g-flower':'#ff8a3d'};
 const CREAM=[['#fff1f6','#ffd1e3','분홍'],['#fffbe8','#fff0b3','노랑'],['#f3efff','#d9ccff','보라'],['#f0faff','#c7ecff','하늘']];
 let lv=0,sel='g-berry',cream=0,placed=[],mission=[];
 const info=document.createElement('div');info.className='gbox ginfo';
 const box=document.createElement('div');box.className='gbox deco';
 const items=document.createElement('div');items.className='items';items.innerHTML=ITEMS.map(([k,n],i)=>`<button data-k="${k}" class="${i?'':'sel'}" aria-label="${n}"><svg${IC[k]?` color="${IC[k]}"`:''}><use href="#${k}"/></svg></button>`).join('');
 const creams=document.createElement('div');creams.className='tools creams';creams.innerHTML='<span class="lbl">크림 색</span>'+CREAM.map((c,i)=>`<button data-i="${i}" style="background:${c[1]}" aria-label="${c[2]}"></button>`).join('');
 const acts=document.createElement('div');acts.className='tools';acts.innerHTML='<button class="chip" data-a="undo">되돌리기</button><button class="chip" data-a="clear">처음부터</button><button class="chip" data-a="check" style="background:var(--sun)">다 했어요!</button>';
 S.append(lvSeg(l=>{lv=l;start()}),info,items,box,creams,acts);
 function cake(){const c=CREAM[cream];return`<svg class="cake" viewBox="0 0 300 250"><ellipse cx="150" cy="228" rx="130" ry="16" fill="#e6e6ea"/><rect x="40" y="140" width="220" height="86" rx="18" fill="${c[1]}"/><path d="M40 160q20 18 40 0t40 0 40 0 40 0 40 0 20 0" fill="${c[0]}"/><rect x="75" y="70" width="150" height="76" rx="16" fill="${c[0]}"/><path d="M75 88q19 16 37 0t38 0 38 0 37 0" fill="${c[1]}"/>${placed.map(p=>U(p.k,p.x-16,p.y-16,32,IC[p.k])).join('')}</svg>`}
 function render(){box.innerHTML=cake()}
 function start(){placed=[];cream=0;
  if(lv===0){mission=[];info.textContent='마음대로 꾸며요! 아래에서 고르고 케이크를 콕 누르면 올라가요.'}
  else{const pool=shuf(ITEMS.slice()).slice(0,lv===1?2:3);mission=pool.map(([k,n])=>({k,n,c:lv===1?rnd(1,3):rnd(2,6)}));
   if(lv===2)mission.cream=rnd(0,3);
   info.textContent='미션: '+mission.map(m=>`${m.n} ${m.c}개`).join(', ')+(lv===2?`, 크림은 ${CREAM[mission.cream][2]}색`:'')+'!'}
  render()}
 items.onclick=e=>{const b=e.target.closest('button');if(!b)return;sel=b.dataset.k;items.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b))};
 creams.onclick=e=>{const b=e.target.closest('button');if(!b)return;cream=+b.dataset.i;render()};
 box.onclick=e=>{const sv=e.target.closest('svg.cake');if(!sv)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());
  placed.push({k:sel,x:p.x,y:p.y});tone(500+placed.length*20,.1,'triangle');render()};
 acts.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;
  if(a==='undo'){placed.pop();render()}else if(a==='clear')start();
  else{if(!mission.length){win(info,0,'정원이표 케이크 완성! 맛있겠다!');return}
   const bad=mission.filter(m=>placed.filter(p=>p.k===m.k).length!==m.c),cb=lv===2&&cream!==mission.cream;
   if(!bad.length&&!cb)win(info,lv,'미션 성공! 멋진 케이크야!');
   else{wrong();info.textContent='다시 세어 볼까? '+bad.map(m=>`${m.n}는 ${placed.filter(p=>p.k===m.k).length}개 (미션 ${m.c}개)`).join(', ')+(cb?' 크림 색도 확인해요.':'')}}};
 hooks.deco=()=>{if(!box.children.length)start()}}

/* 5. 동물 키우기 */
{const S=addGame('pet','동물 키우기','문제를 맞히고 먹이를 줘요','#3a9b4a',
 `<ellipse cx="110" cy="106" rx="60" ry="9" fill="rgba(0,0,0,.12)"/>${U('squirrel',72,24,80)}${U('g-heart',150,14,26,'#ff5fa2')}${U('g-apple',34,70,32)}`,
 {bpm:96,w:'sine',m:'C5 . D5 . E5 . C5 . E5 . F5 . G5 . . . G5 A5 G5 F5 E5 . C5 . D5 . G4 . C5 . . .',b:'C3 G2 C3 G2'});
 let P={k:null,lv:1,xp:0,food:0,full:60,t:Date.now()},qlv=0,qa=0,busy=false;
 try{Object.assign(P,JSON.parse(localStorage.getItem('bj-pet')||'{}'))}catch(e){}
 const save=()=>{P.t=Date.now();try{localStorage.setItem('bj-pet',JSON.stringify(P))}catch(e){}};
 const pick0=document.createElement('div');pick0.className='tools';
 const box=document.createElement('div');box.className='gbox petbox';
 const qbox=document.createElement('div');qbox.className='gbox';qbox.innerHTML='<div class="qbig"></div><div class="ginfo"></div><div class="answers"></div>';
 S.append(pick0,lvSeg(l=>{qlv=l;newQ()}),box,qbox);
 pick0.innerHTML='<span class="lbl">누구를 키울까?</span>'+KS.map(k=>`<button class="chip" data-k="${k}">${ico(k)}${NM[k]}</button>`).join('');
 pick0.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(P.k!==b.dataset.k){P={k:b.dataset.k,lv:1,xp:0,food:P.food||0,full:60,t:Date.now()};save()}render('안녕 정원아! 나랑 놀자!')};
 function decay(){const m=(Date.now()-P.t)/60000;P.full=Math.max(0,P.full-Math.floor(m/10));}
 function render(msg){pick0.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.k===P.k));
  if(!P.k){box.innerHTML='<div class="say">위에서 키울 친구를 골라 주세요!</div>';return}
  const sz=Math.min(230,110+P.lv*14);
  box.innerHTML=`<div class="say"></div><svg class="pet" width="${sz}" height="${sz}" aria-label="${NM[P.k]}"><use href="#${P.k}"/></svg><b style="font-weight:400;font-size:22px">${NM[P.k]} · 레벨 ${P.lv}</b><div>배부름</div><div class="bar"><i style="width:${P.full}%"></i></div><div class="tools"><button class="chip" data-a="feed">${ico('g-apple')}먹이 주기 (${P.food}개)</button><button class="chip" data-a="pat">쓰다듬기</button></div>`;
  box.querySelector('.say').textContent=msg||(P.full<30?'배고파요… 문제를 맞혀서 사과를 모아 줘!':'정원아, 문제 맞히고 사과 줘!')}
 box.onclick=e=>{const a=e.target.closest('button')?.dataset.a||(e.target.closest('.pet')?'pat':null);if(!a||!P.k)return;
  if(a==='pat'){tone(1200,.1,'sine');setTimeout(()=>tone(1500,.12,'sine'),90);render(pick(['헤헤, 간지러워!','정원이 좋아!','기분 최고야!']));return}
  if(P.food<=0){wrong();render('사과가 없어요. 아래 문제를 맞혀 볼까?');return}
  if(P.full>=100){render('배불러요! 조금 있다가 줘.');return}
  P.food--;P.full=Math.min(100,P.full+20);P.xp++;let msg='냠냠, 맛있다!';tone(500,.1,'triangle');setTimeout(()=>tone(700,.1,'triangle'),120);
  if(P.xp>=P.lv*3){P.xp=0;P.lv++;msg=`야호! ${NM[P.k]}가 쑥 컸어요! 레벨 ${P.lv}!`;yay();addStar()}save();render(msg)};
 function newQ(){busy=false;let a,b,o,ans;
  if(qlv===0){o=pick(['+','-']);a=rnd(1,9);b=rnd(1,o==='-'?a:10-a);}
  else if(qlv===1){o=pick(['+','-','×']);if(o==='×'){a=rnd(1,9);b=pick([2,5])}else{a=rnd(5,19);b=rnd(1,o==='-'?a:20-a)}}
  else{o=pick(['+','-','×','÷']);if(o==='×'){a=rnd(2,9);b=rnd(2,9)}else if(o==='÷'){b=rnd(2,9);ans=rnd(2,9);a=b*ans}else{a=rnd(15,80);b=rnd(5,o==='-'?a-1:99-a)}}
  ans=o==='+'?a+b:o==='-'?a-b:o==='×'?a*b:a/b;qa=ans;
  qbox.querySelector('.qbig').textContent=`${a} ${o} ${b} = ?`;qbox.querySelector('.ginfo').textContent='맞히면 사과 1개!';
  const set=new Set([ans]);while(set.size<3){const c=ans+pick([-1,1,-2,2,-10,10,b,-b]);if(c>=0)set.add(c)}
  qbox.querySelector('.answers').innerHTML=shuf([...set]).map(n=>`<button data-n="${n}">${n}</button>`).join('')}
 qbox.querySelector('.answers').onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;
  if(+b.dataset.n===qa){busy=true;b.classList.add('ok');P.food++;save();yay();qbox.querySelector('.ginfo').innerHTML=cheer('사과를 얻었어!');render(P.k?'사과다! 나 줄 거야?':null);setTimeout(newQ,1100)}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');wrong();qbox.querySelector('.ginfo').textContent='다시 생각해 볼까?'}};
 hooks.pet=()=>{decay();save();render();if(!qbox.querySelector('.answers').children.length)newQ()}}

/* 6. 퍼즐: 미로, 블록 밀기, 그림 조각 */
{const S=addGame('puzzle','퍼즐 놀이','미로, 블록 밀기, 그림 조각','#7a4fd6',
 `<rect x="20" y="14" width="80" height="80" rx="8" fill="#fff" stroke="#5b4a9e" stroke-width="4"/><path d="M40 14v50h20V34h20v60" stroke="#5b4a9e" stroke-width="4" fill="none"/>${U('g-flower',78,72,18,'#ff5fa2')}<g font-family="Jua" font-size="20" text-anchor="middle"><rect x="120" y="14" width="38" height="38" rx="8" fill="#ffd23f"/><text x="139" y="40">1</text><rect x="162" y="14" width="38" height="38" rx="8" fill="#ffd23f"/><text x="181" y="40">2</text><rect x="120" y="56" width="38" height="38" rx="8" fill="#ffd23f"/><text x="139" y="82">3</text></g>`,
 {bpm:100,w:'triangle',m:'E5 . D5 . C5 . D5 . E5 E5 E5 . D5 D5 D5 . E5 G5 G5 . E5 D5 C5 . D5 . E5 . C5 . . .',b:'C3 G2 C3 G2'});
 let lv=0,mode=0;
 const info=document.createElement('div');info.className='ginfo gbox';const area=document.createElement('div');
 const again=document.createElement('button');again.className='chip';again.textContent='새 퍼즐';again.style.margin='0 auto';again.onclick=()=>start();
 S.append(subSeg(['미로','블록 밀기','그림 조각'],i=>{mode=i;start()}),lvSeg(l=>{lv=l;start()}),info,area,again);
 function start(){area.innerHTML='';area.onclick=null;document.onkeydown=null;[maze,slide,jig][mode]()}
 /* 미로 */
 let M;
 function maze(){const n=[5,8,12][lv],walls=[];for(let i=0;i<n*n;i++)walls.push([1,1,1,1]);const seen=new Set([0]),st=[0];
  while(st.length){const c=st[st.length-1],x=c%n,y=Math.floor(c/n),nb=[[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]].filter(([dx,dy])=>x+dx>=0&&x+dx<n&&y+dy>=0&&y+dy<n&&!seen.has((y+dy)*n+x+dx));
   if(!nb.length){st.pop();continue}const[dx,dy,w,w2]=pick(nb),d=(y+dy)*n+x+dx;walls[c][w]=0;walls[d][w2]=0;seen.add(d);st.push(d)}
  const k=pick(KS);M={n,walls,p:0,k,done:false};
  area.innerHTML=`<canvas class="maze"></canvas><div class="arrows" style="margin-top:10px"><span></span><button data-d="0" aria-label="위">▲</button><span></span><button data-d="3" aria-label="왼쪽">◀</button><button data-d="2" aria-label="아래">▼</button><button data-d="1" aria-label="오른쪽">▶</button></div>`;
  info.textContent=`${NM[k]}를 꽃까지 데려다줘요! 화살표를 누르거나 미로를 밀어요.`;
  const cv=area.querySelector('canvas');requestAnimationFrame(()=>drawMaze(cv));
  area.onclick=e=>{const b=e.target.closest('[data-d]');if(b)mv(+b.dataset.d,cv)};
  let sx=0,sy=0;cv.onpointerdown=e=>{sx=e.clientX;sy=e.clientY};cv.onpointerup=e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.hypot(dx,dy)<20)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0),cv)};
  document.onkeydown=e=>{if(BJ.cur!=='puzzle')return;const d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(d!==undefined){e.preventDefault();mv(d,cv)}}}
 function mv(d,cv){if(M.done)return;const n=M.n;if(M.walls[M.p][d]){tone(150,.06,'square',.04);return}
  M.p+=[-n,1,n,-1][d];tone(520+rnd(0,80),.05,'triangle');drawMaze(cv);if(M.p===n*n-1){M.done=true;win(info,lv,`${NM[M.k]}가 꽃에 도착했어!`)}}
 function drawMaze(cv){const r=cv.getBoundingClientRect(),dp=devicePixelRatio||1;if(!r.width)return;cv.width=r.width*dp;cv.height=r.width*dp;const g=cv.getContext('2d');g.setTransform(dp,0,0,dp,0,0);
  const n=M.n,W=r.width,pad=8,c=(W-pad*2)/n;g.fillStyle='#fff';g.fillRect(0,0,W,W);g.strokeStyle='#5b4a9e';g.lineWidth=Math.max(3,c/8);g.lineCap='round';g.beginPath();
  M.walls.forEach((w,i)=>{const x=pad+(i%n)*c,y=pad+Math.floor(i/n)*c;if(w[0]){g.moveTo(x,y);g.lineTo(x+c,y)}if(w[1]){g.moveTo(x+c,y);g.lineTo(x+c,y+c)}if(w[2]){g.moveTo(x,y+c);g.lineTo(x+c,y+c)}if(w[3]){g.moveTo(x,y);g.lineTo(x,y+c)}});g.stroke();
  g.fillStyle='#ff5fa2';const gx=pad+(n-.5)*c,gy=pad+(n-.5)*c;for(let a=0;a<5;a++){g.beginPath();g.arc(gx+Math.cos(a*1.257)*c*.2,gy+Math.sin(a*1.257)*c*.2,c*.17,0,7);g.fill()}g.fillStyle='#ffd23f';g.beginPath();g.arc(gx,gy,c*.13,0,7);g.fill();
  const px=pad+(M.p%n)*c,py=pad+Math.floor(M.p/n)*c;if(img[M.k].complete)g.drawImage(img[M.k],px+c*.08,py+c*.08,c*.84,c*.84);else img[M.k].onload=()=>drawMaze(cv)}
 /* 블록 밀기 */
 let T;
 function slide(){const n=lv<2?3:4,mvN=[10,60,150][lv];let b=[...Array(n*n-1).keys()].map(x=>x+1).concat(0),e=n*n-1,last=-1;
  for(let i=0;i<mvN;i++){const x=e%n,y=Math.floor(e/n),c=[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,b2])=>a>=0&&a<n&&b2>=0&&b2<n).map(([a,b2])=>b2*n+a).filter(p=>p!==last);const p=pick(c);[b[e],b[p]]=[b[p],b[e]];last=e;e=p}
  if(b.every((v,i)=>v===(i+1)%(n*n)))return slide();
  T={n,b,moves:0,done:false};info.textContent='숫자를 1부터 차례대로 놓아요. 빈칸 옆 블록을 누르면 밀려요.';area.innerHTML=`<div class="slide" style="grid-template-columns:repeat(${n},1fr)"></div>`;drawSlide()}
 function drawSlide(){const el=area.querySelector('.slide');el.innerHTML=T.b.map((v,i)=>`<button data-i="${i}" class="${v?'':'e'}">${v||''}</button>`).join('');
  el.onclick=e=>{const b=e.target.closest('button');if(!b||T.done)return;const i=+b.dataset.i,e0=T.b.indexOf(0),n=T.n;
   if(Math.abs(i-e0)===n||(Math.abs(i-e0)===1&&Math.floor(i/n)===Math.floor(e0/n))){[T.b[i],T.b[e0]]=[T.b[e0],T.b[i]];T.moves++;tone(440+T.b[e0]*30,.06,'triangle');drawSlide();
    if(T.b.every((v,j)=>v===(j+1)%(n*n))){T.done=true;win(info,lv,`${T.moves}번 만에 다 맞췄어!`)}}else tone(150,.06,'square',.04)}}
 /* 그림 조각 */
 let J;
 function jig(){const n=[2,3,4][lv],k=pick(KS),k2=pick(KS.filter(x=>x!==k));
  const pic=`<rect width="300" height="300" fill="#bfeaff"/><rect y="190" width="300" height="110" fill="#8fdc6e"/>${U('g-sun',220,20,60)}${U('g-cloud',30,30,70)}${U('g-tree',10,120,110)}${U(k,90,100,150)}${U(k2,210,190,80)}${U('g-flower',30,240,40,'#ff5fa2')}${U('g-flower',150,250,34,'#9a6cff')}${U('g-butterfly',230,120,40,'#ff8a3d')}`;
  let ord=shuf([...Array(n*n).keys()]);while(ord.every((v,i)=>v===i))ord=shuf(ord);J={n,ord,sel:-1,done:false,pic};
  info.textContent='조각 두 개를 차례로 누르면 자리가 바뀌어요. 그림을 완성해요!';area.innerHTML=`<div class="jig" style="grid-template-columns:repeat(${n},1fr)"></div>`;drawJig()}
 function drawJig(){const el=area.querySelector('.jig'),n=J.n,s=300/n;
  el.innerHTML=J.ord.map((p,i)=>`<button data-i="${i}" class="${J.sel===i?'sel':''}" aria-label="조각"><svg viewBox="${(p%n)*s} ${Math.floor(p/n)*s} ${s} ${s}">${J.pic}</svg></button>`).join('');
  el.onclick=e=>{const b=e.target.closest('button');if(!b||J.done)return;const i=+b.dataset.i;
   if(J.sel<0){J.sel=i;tone(600,.05,'triangle')}else{[J.ord[i],J.ord[J.sel]]=[J.ord[J.sel],J.ord[i]];J.sel=-1;tone(800,.07,'triangle');
    if(J.ord.every((v,j)=>v===j)){J.done=true;el.style.gap='0';win(info,lv,'그림 완성! 정원이 퍼즐 박사!')}}drawJig()}}
 hooks.puzzle=()=>{if(!area.children.length)start();else if(mode===0)requestAnimationFrame(()=>drawMaze(area.querySelector('canvas')))}}

/* 7. 피아노 */
{const S=addGame('piano','피아노 놀이','치고, 따라 하고, 노래해요','#d98a00',
 `${['#ff6b6b','#ff9f43','#ffd23f','#5cc96b','#2fb4f0','#6c7cff','#b07cff'].map((c,i)=>`<rect x="${18+i*27}" y="20" width="24" height="84" rx="6" fill="${c}"/>`).join('')}<text x="110" y="96" text-anchor="middle" font-family="Jua" font-size="14" fill="#fff">도 레 미 파 솔 라 시</text>`,
 null);
 const KEYS=[['도',523.25,'#ff6b6b'],['레',587.33,'#ff9f43'],['미',659.25,'#ffd23f'],['파',698.46,'#5cc96b'],['솔',783.99,'#2fb4f0'],['라',880,'#6c7cff'],['시',987.77,'#b07cff'],['도',1046.5,'#ff8fbf']];
 const SONGS2=[{n:'반짝반짝 작은 별',s:'0 0 4 4 5 5 4 . 3 3 2 2 1 1 0 . 4 4 3 3 2 2 1 . 4 4 3 3 2 2 1 . 0 0 4 4 5 5 4 . 3 3 2 2 1 1 0'},{n:'나비야',s:'4 2 2 . 3 1 1 . 0 1 2 3 4 4 4 . 4 2 2 2 3 1 1 1 0 2 4 4 2 2 2'}];
 let lv=0,mode=0,seq=[],pos=0,round=0,listen=false,song=null,si=0;
 const info=document.createElement('div');info.className='gbox ginfo';const line=document.createElement('div');line.className='songline';
 const keys=document.createElement('div');keys.className='keys';keys.innerHTML=KEYS.map(([n,f,c],i)=>`<button data-i="${i}" style="background:${c}">${n}</button>`).join('');
 const go2=document.createElement('button');go2.className='push';go2.style.margin='0 auto';
 S.append(subSeg(['자유 연주','따라 치기','노래 치기'],i=>{mode=i;start()}),lvSeg(l=>{lv=l;start()}),info,line,keys,go2);
 const kb=[...keys.children];
 function play(i,d=.6){try{const ac=BJ.ac||(BJ.ac=new (window.AudioContext||window.webkitAudioContext)());if(ac.state==='suspended')ac.resume();const t=ac.currentTime,f=KEYS[i][1];
  [[f,'triangle',.22],[f*2,'sine',.05]].forEach(([fr,w,v])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)})}catch(e){}
  kb[i].classList.add('on');setTimeout(()=>kb[i].classList.remove('on'),180)}
 const nk=()=>lv===0?5:8;
 function start(){listen=false;seq=[];round=0;kb.forEach((b,i)=>{b.classList.remove('hint');b.style.opacity=mode===1&&i>=nk()?'.35':''});line.textContent='';go2.hidden=mode===0;
  if(mode===0){info.textContent='마음대로 쳐 봐요! 건반을 누르면 소리가 나요.'}
  else if(mode===1){info.textContent=`잘 듣고 똑같이 쳐요. ${[4,6,8][lv]}번 성공하면 끝!`;go2.textContent='들려줘!'}
  else{song=SONGS2[lv===2?1:0];si=0;go2.textContent='처음부터';info.textContent=`${song.n}: ${lv===0?'반짝이는 건반을 눌러요.':lv===1?'반짝이는 건반을 따라 끝까지 쳐요.':'아래 계이름을 보고 쳐요.'}`;showSong()}}
 function notes(){const a=song.s.split(' ');return lv===0?a.slice(0,15):a}
 function showSong(){const a=notes();let j=-1;line.innerHTML=a.map(x=>{if(x==='.')return' ';j++;return`<span class="${j===si?'now':''}">${KEYS[+x][0]}</span>`}).join('');
  const nn=a.filter(x=>x!=='.');kb.forEach((b,i)=>b.classList.toggle('hint',lv<2&&si<nn.length&&+nn[si]===i))}
 function playSeq(){listen=false;pos=0;info.textContent='잘 들어 봐요…';let t=0;const sp=[750,600,450][lv];seq.forEach(i=>{setTimeout(()=>play(i,.4),t+=sp)});setTimeout(()=>{listen=true;info.textContent='이제 정원이 차례!'},t+sp)}
 go2.onclick=()=>{if(mode===1){if(!seq.length){seq=Array.from({length:[2,3,4][lv]},()=>rnd(0,nk()-1));round=0}playSeq()}else{si=0;showSong()}};
 keys.onpointerdown=e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const i=+b.dataset.i;play(i);
  if(mode===1&&listen){if(i>=nk())return;if(i===seq[pos]){pos++;if(pos===seq.length){listen=false;round++;
     if(round>=[4,6,8][lv]){win(info,lv,'정원이 음악 천재!');seq=[];return}info.textContent=`딩동댕! ${round}번 성공`;seq.push(rnd(0,nk()-1));setTimeout(playSeq,900)}}
   else{listen=false;setTimeout(wrong,250);info.textContent='앗, 다시 들어 볼까?';setTimeout(playSeq,1300)}}
  if(mode===2){const nn=notes().filter(x=>x!=='.');if(si>=nn.length)return;if(i===+nn[si]){si++;showSong();if(si===nn.length)setTimeout(()=>win(info,lv,`${song.n} 완성! 짝짝짝!`),400)}}};
 hooks.piano=()=>{if(!info.textContent)start()}}

/* 8. 구름 새총: 꽃씨 공을 쏘아 블록 위 심술 먹구름을 맞히면 무지개로 바뀌어요 (물리: Matter.js) */
{const S=addGame('sling','구름 새총','꽃씨 공으로 먹구름을 맞혀요','#2f7fd0',
 `<rect width="220" height="120" rx="12" fill="#bfeaff"/><rect y="98" width="220" height="22" fill="#7fd36a"/><path d="M38 98V66M38 66l-10-16M38 66l10-16" stroke="#9a6235" stroke-width="7" stroke-linecap="round"/><circle cx="72" cy="40" r="9" fill="#ff5fa2"/><path d="M78 36q30-30 70-4" stroke="#ff5fa2" stroke-width="3" stroke-dasharray="4 6" fill="none"/><rect x="150" y="62" width="10" height="36" fill="#d9a066"/><rect x="190" y="62" width="10" height="36" fill="#d9a066"/><rect x="144" y="54" width="62" height="10" fill="#c98b4f"/><g fill="#9aa3b5"><circle cx="165" cy="40" r="11"/><circle cx="180" cy="36" r="13"/><circle cx="192" cy="42" r="9"/></g><path d="M170 40l5 2M183 40l5-2" stroke="#20304a" stroke-width="2" stroke-linecap="round"/>`,
 {bpm:128,w:'square',m:'G4 . C5 . E5 . G5 . E5 . C5 . D5 . G4 . A4 . D5 . F5 . A5 . G5 F5 E5 D5 C5 . . .',b:'C3 C3 F2 G2'});
 let W=1000;const H=560,GY=500,AX=150,AY=400,MAXD=110,KV=.165,SEEDC=['#ff5fa2','#ff8a3d','#9a6cff','#2fb4f0'];
 let lv=0,stage=1,M=null,eng=null,ball=null,targets=[],blocks=[],shots=0,drag=null,flying=0,state='load',t0=0,fx=[],cv,g,sc=1,ox=0,oy=0,raf=0;
 const info=document.createElement('div');info.className='ginfo';
 const wrap=document.createElement('div');wrap.className='stage';wrap.style.minHeight='260px';wrap.innerHTML='<canvas></canvas><div class="tip" id="stip"></div>';
 const acts=document.createElement('div');acts.className='tools';acts.innerHTML='<button class="chip" data-a="retry">다시 하기</button><button class="chip" data-a="next" style="background:var(--sun)">다음 단계</button>';
 S.append(lvSeg(l=>{lv=l;stage=1;build()}),info,wrap,acts);cv=wrap.firstChild;const stip=wrap.lastChild;g=cv.getContext('2d');
 function load(cb){if(window.Matter)return cb();info.textContent='준비 중이에요…';const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/matter-js@0.19.0/build/matter.min.js';s.crossOrigin='anonymous';s.onload=cb;s.onerror=()=>{info.textContent='처음 한 번은 인터넷이 연결되어 있어야 해요.'};document.head.appendChild(s)}
 function size(){const r=wrap.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;cv.width=r.width*d;cv.height=r.height*d;sc=Math.min(r.width/W,r.height/H);ox=(r.width-W*sc)/2;oy=r.height-H*sc;g.setTransform(d,0,0,d,0,0)}
 const shotsFor=()=>[5,4,3][lv];
 function build(){if(!window.Matter)return load(build);M=Matter;{const r=wrap.getBoundingClientRect();W=r.width?Math.round(Math.max(680,Math.min(1000,H*r.width/r.height))):1000}const{Engine,Bodies,Composite,Events}=M;
  eng=Engine.create({enableSleeping:true});eng.gravity.y=1;
  const ground=Bodies.rectangle(W/2,GY+40,W*3,80,{isStatic:true,label:'ground',friction:1});
  blocks=[];targets=[];fx=[];
  const towers=[[1,1,2],[2,2,2],[2,3,3]][lv][Math.min(2,stage-1)],levels=[[1,1,2],[1,2,2],[2,2,3]][lv][Math.min(2,stage-1)];
  const stone=lv===2;
  for(let t=0;t<towers;t++){const cx=W-110-(towers-1-t)*140;let base=GY;
   for(let l=0;l<levels;l++){const ph=78,pw=18,plw=130;
    blocks.push(Bodies.rectangle(cx-48,base-ph/2,pw,ph,{label:'block',friction:.9,density:stone&&l===0?.004:.0012,stone:stone&&l===0}));
    blocks.push(Bodies.rectangle(cx+48,base-ph/2,pw,ph,{label:'block',friction:.9,density:stone&&l===0?.004:.0012,stone:stone&&l===0}));
    if(lv>0||l===0){if(l===0&&lv>0)targets.push(Bodies.circle(cx,base-22,21,{label:'target',density:.0008,friction:.6}))}
    blocks.push(Bodies.rectangle(cx,base-ph-9,plw,18,{label:'block',friction:.9,density:.0012}));base-=ph+18}
   targets.push(Bodies.circle(cx,base-23,22,{label:'target',density:.0008,friction:.6}))}
  Composite.add(eng.world,[ground,...blocks,...targets]);
  shots=shotsFor();state='aim';t0=performance.now();newBall();
  Events.on(eng,'collisionStart',ev=>{if(performance.now()-t0<1200)return;for(const p of ev.pairs){for(const[a,b]of[[p.bodyA,p.bodyB],[p.bodyB,p.bodyA]]){if(a.label!=='target'||a.popped)continue;
    const rv=Math.hypot(a.velocity.x-b.velocity.x,a.velocity.y-b.velocity.y);if(b.label==='ball'&&rv>1.5||b.label==='block'&&rv>2.6||b.label==='target'&&rv>2.6||b.label==='ground'&&rv>3.2)pop(a)}}});
  stip.textContent=innerHeight>innerWidth?'휴대폰을 옆으로 눕히면 더 크게 보여요':'';info.textContent=`${NM.squirrel}의 새총! 꽃씨 공을 뒤로 당겼다 놓아요. 먹구름 ${targets.length}개, 공 ${shots}개`;size();loop()}
 function newBall(){const{Bodies,Composite,Body}=M;if(ball&&!ball.done)Composite.remove(eng.world,ball);
  ball=Bodies.circle(AX,AY,18,{label:'ball',density:.006,restitution:.35,friction:.4,frictionAir:.004,isStatic:true});ball.col=SEEDC[(shotsFor()-shots)%SEEDC.length];Composite.add(eng.world,ball);flying=0}
 function pop(t){t.popped=true;M.Composite.remove(eng.world,t);fx.push({x:t.position.x,y:t.position.y,t:0});tone(900,.12,'triangle');setTimeout(()=>tone(1300,.15,'sine',.1),90);
  if(targets.every(x=>x.popped)&&state!=='win'){state='win';setTimeout(()=>{win(info,lv,`먹구름이 모두 무지개가 됐어! ${stage}단계 성공!`)},500)}}
 const toW=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc}};
 cv.onpointerdown=e=>{if(state!=='aim'||!ball||!ball.isStatic)return;const p=toW(e);if(Math.hypot(p.x-AX,p.y-AY)>90)return;drag=p;cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!drag)return;let p=toW(e),dx=p.x-AX,dy=p.y-AY,d=Math.hypot(dx,dy);if(d>MAXD){dx*=MAXD/d;dy*=MAXD/d}M.Body.setPosition(ball,{x:AX+dx,y:AY+dy})};
 cv.onpointerup=cv.onpointercancel=()=>{if(!drag)return;drag=null;const dx=AX-ball.position.x,dy=AY-ball.position.y;if(Math.hypot(dx,dy)<15){M.Body.setPosition(ball,{x:AX,y:AY});return}
  M.Body.setStatic(ball,false);ball.sleepThreshold=1e9;M.Sleeping.set(ball,false);M.Body.setVelocity(ball,{x:dx*KV,y:dy*KV});shots--;state='fly';flying=performance.now();tone(300,.12,'sawtooth',.06);setTimeout(()=>tone(700,.1,'sine',.08),60)};
 function guide(){const dx=AX-ball.position.x,dy=AY-ball.position.y;if(Math.hypot(dx,dy)<15||lv===2)return;let x=ball.position.x,y=ball.position.y,vx=dx*KV,vy=dy*KV;const gg=1*.001*(1000/60)**2,n=lv===0?60:22;
  g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){for(let k=0;k<3;k++){vy+=gg;vx*=.996;vy*=.996;x+=vx;y+=vy}if(y>GY)break;g.beginPath();g.arc(x,y,4-i/n*2,0,7);g.fill()}}
 function loop(){cancelAnimationFrame(raf);const step=()=>{if(BJ.cur!=='sling'||!eng){raf=0;return}M.Engine.update(eng,1000/60);
   for(const t of targets)if(!t.popped&&(t.position.y>GY+30||t.position.x<-50||t.position.x>W+50)&&performance.now()-t0>1200)pop(t);
   if(state==='fly'){const sp=ball.speed,out=ball.position.x>W+60||ball.position.x<-60,old=performance.now()-flying>7000;
    if(out||old||(sp<.25&&performance.now()-flying>900)){if(state==='fly'){if(shots>0){state='aim';newBall();info.textContent=`공 ${shots}개 남았어요. 먹구름 ${targets.filter(t=>!t.popped).length}개!`}else{state='lose';setTimeout(()=>{if(state==='lose'){wrong();info.textContent='아깝다! "다시 하기"로 한 번 더 해 볼까?'}},900)}}}}
   draw();raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
 function draw(){const r=wrap.getBoundingClientRect();g.save();const sky=g.createLinearGradient(0,0,0,r.height);sky.addColorStop(0,'#8fd9ff');sky.addColorStop(1,'#e6f8ff');g.fillStyle=sky;g.fillRect(0,0,r.width,r.height);
  g.translate(ox,oy);g.scale(sc,sc);
  g.fillStyle='#a8e48a';g.beginPath();g.ellipse(250,GY+20,380,90,0,Math.PI,0);g.ellipse(800,GY+30,420,110,0,Math.PI,0);g.fill();
  g.fillStyle='#6cc957';g.fillRect(-500,GY,W+1000,H-GY+10);
  for(let i=0;i<14;i++){const x=40+i*75,c=['#ff5fa2','#ffd23f','#9a6cff','#fff'][i%4];g.fillStyle=c;for(let a=0;a<5;a++){g.beginPath();g.arc(x+Math.cos(a*1.26)*6,GY+30+Math.sin(a*1.26)*6,5,0,7);g.fill()}g.fillStyle='#ffd23f';g.beginPath();g.arc(x,GY+30,3.5,0,7);g.fill()}
  /* 새총 뒤쪽 줄 */const bx=ball&&ball.isStatic?ball.position.x:AX,by=ball&&ball.isStatic?ball.position.y:AY;
  g.strokeStyle='#7a4b20';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(AX,GY);g.lineTo(AX,AY+40);g.lineTo(AX-26,AY-8);g.moveTo(AX,AY+40);g.lineTo(AX+26,AY-8);g.stroke();
  g.strokeStyle='#ff5fa2';g.lineWidth=6;g.beginPath();g.moveTo(AX+26,AY-8);g.lineTo(bx,by);g.stroke();
  if(img.squirrel.complete)g.drawImage(img.squirrel,AX-120,GY-80,80,80);
  if(state==='aim'&&ball&&ball.isStatic)guide();
  for(const b of blocks){g.save();g.translate(b.position.x,b.position.y);g.rotate(b.angle);const w=b.bounds.max.x-b.bounds.min.x,h=0;const v=b.vertices,ww=Math.hypot(v[1].x-v[0].x,v[1].y-v[0].y),hh=Math.hypot(v[2].x-v[1].x,v[2].y-v[1].y);
   g.fillStyle=b.stone?'#a3abbb':'#d9a066';g.fillRect(-ww/2,-hh/2,ww,hh);g.strokeStyle=b.stone?'#7c8496':'#a8743f';g.lineWidth=3;g.strokeRect(-ww/2,-hh/2,ww,hh);
   if(!b.stone){g.beginPath();g.moveTo(-ww/2+4,-hh/4);g.lineTo(ww/2-4,-hh/4);g.stroke()}g.restore()}
  for(const t of targets){if(t.popped)continue;const{x,y}=t.position;g.save();g.translate(x,y);g.rotate(t.angle);g.fillStyle='#9aa3b5';[[-12,4,14],[2,-4,17],[14,5,12],[0,8,14]].forEach(([a,b,rr])=>{g.beginPath();g.arc(a,b,rr,0,7);g.fill()});
   g.strokeStyle='#20304a';g.lineWidth=2.5;g.beginPath();g.moveTo(-10,-2);g.lineTo(-3,1);g.moveTo(10,-2);g.lineTo(3,1);g.stroke();g.beginPath();g.arc(0,12,5,Math.PI+.4,-.4);g.stroke();g.restore()}
  if(ball){const{x,y}=ball.position;g.save();g.translate(x,y);g.rotate(ball.angle);g.fillStyle=ball.col;g.beginPath();g.arc(0,0,18,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(-6,-6,5,0,7);g.fill();g.fillStyle='#3fae4f';g.beginPath();g.ellipse(4,-20,8,4,-.5,0,7);g.fill();g.restore()}
  g.strokeStyle='#ff5fa2';g.lineWidth=6;g.beginPath();g.moveTo(AX-26,AY-8);g.lineTo(bx,by);g.stroke();
  for(const f of fx){f.t++;const a=Math.max(0,1-f.t/70);if(!a)continue;['#ff4d4d','#ff8a3d','#ffd23f','#5cc96b','#2fb4f0','#9a6cff'].forEach((c,i)=>{g.strokeStyle=c;g.globalAlpha=a;g.lineWidth=5;g.beginPath();g.arc(f.x,f.y-f.t*.6,14+i*5+f.t*.3,Math.PI,0);g.stroke()});g.globalAlpha=1}
  g.fillStyle='#20304a';g.font='34px Jua,sans-serif';g.textAlign='left';g.fillText(`${stage}단계`,20,48);
  for(let i=0;i<shots-(state==='aim'?1:0);i++){g.fillStyle=SEEDC[(i+shotsFor()-shots+1)%4];g.beginPath();g.arc(AX-30-i*26,GY+40,10,0,7);g.fill()}
  g.restore()}
 acts.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;if(a==='next'){if(state!=='win'){info.textContent='먹구름을 모두 맞혀야 다음 단계로 가요!';wrong();return}stage++}build()};
 const ro2=new ResizeObserver(()=>{if(BJ.cur==='sling')size()});ro2.observe(wrap);
 BJ.sl=()=>({state,shots,W,b:ball&&{x:ball.position.x,y:ball.position.y,s:ball.isStatic,sp:ball.speed}});
 hooks.sling=()=>{size();if(!eng)build();else loop()}}
}
